use std::env;
use std::fs;
use std::io::{BufRead, BufReader, Read, Write};
use std::net::{TcpListener, TcpStream};
use std::path::{Component, Path, PathBuf};
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::{Duration, SystemTime, UNIX_EPOCH};

const MAX_BODY_BYTES: usize = 1024 * 1024; // 1 MB
const MAX_HEADERS: usize = 128;

struct AppState {
    public_dir: PathBuf,
    data_dir: PathBuf,
    state_file: PathBuf,
    file_lock: Mutex<()>,
}

fn main() {
    let host = env::var("HOST").unwrap_or_else(|_| "0.0.0.0".to_string());
    let port: u16 = env::var("PORT")
        .ok()
        .and_then(|v| v.parse().ok())
        .unwrap_or(3000);
    let public_dir = PathBuf::from(env::var("PUBLIC_DIR").unwrap_or_else(|_| "./public".to_string()));
    let data_dir = PathBuf::from(env::var("DATA_DIR").unwrap_or_else(|_| "./data".to_string()));
    let state_file = data_dir.join("progress.json");

    let state = Arc::new(AppState {
        public_dir,
        data_dir,
        state_file: state_file.clone(),
        file_lock: Mutex::new(()),
    });

    let addr = format!("{}:{}", host, port);
    let listener = TcpListener::bind(&addr).unwrap_or_else(|err| {
        eprintln!("Failed to bind {}: {}", addr, err);
        std::process::exit(1);
    });

    println!("My Gym Schedule server (Rust) running at http://{}", addr);
    println!("Data file: {}", state_file.display());

    for incoming in listener.incoming() {
        match incoming {
            Ok(stream) => {
                let st = Arc::clone(&state);
                thread::spawn(move || {
                    if let Err(err) = handle_connection(stream, &st) {
                        eprintln!("Request error: {}", err);
                    }
                });
            }
            Err(err) => {
                eprintln!("Accept error: {}", err);
            }
        }
    }
}

fn handle_connection(stream: TcpStream, state: &AppState) -> std::io::Result<()> {
    let _ = stream.set_read_timeout(Some(Duration::from_secs(10)));
    let _ = stream.set_write_timeout(Some(Duration::from_secs(10)));

    let mut reader = BufReader::new(&stream);
    let mut writer = &stream;

    let mut request_line = String::new();
    let bytes_read = reader.read_line(&mut request_line)?;
    if bytes_read == 0 {
        return Ok(());
    }

    let mut parts = request_line.split_whitespace();
    let method = match parts.next() {
        Some(m) => m,
        None => {
            return write_json(writer, "400 Bad Request", r#"{"error":"Bad request"}"#, false);
        }
    };
    let raw_target = match parts.next() {
        Some(t) => t,
        None => {
            return write_json(writer, "400 Bad Request", r#"{"error":"Bad request"}"#, false);
        }
    };

    let path_only = raw_target.split('?').next().unwrap_or(raw_target);

    let mut content_length: Option<usize> = None;
    for _ in 0..MAX_HEADERS {
        let mut line = String::new();
        let n = reader.read_line(&mut line)?;
        if n == 0 || line == "\r\n" || line == "\n" {
            break;
        }
        if let Some((name, value)) = line.split_once(':') {
            if name.trim().eq_ignore_ascii_case("content-length") {
                if let Ok(len) = value.trim().parse::<usize>() {
                    content_length = Some(len);
                } else {
                    return write_json(
                        writer,
                        "400 Bad Request",
                        r#"{"error":"Invalid Content-Length"}"#,
                        method == "HEAD",
                    );
                }
            }
        }
    }

    let head_only = method == "HEAD";

    if path_only == "/api/health" && (method == "GET" || head_only) {
        return write_json(writer, "200 OK", r#"{"ok":true}"#, head_only);
    }

    if path_only == "/api/state" && (method == "GET" || head_only) {
        let json = read_state(state);
        return write_json(writer, "200 OK", &json, head_only);
    }

    if path_only == "/api/state" && method == "PUT" {
        let len = match content_length {
            Some(l) => l,
            None => {
                return write_json(
                    writer,
                    "411 Length Required",
                    r#"{"error":"Content-Length required"}"#,
                    false,
                );
            }
        };
        if len > MAX_BODY_BYTES {
            return write_json(
                writer,
                "413 Payload Too Large",
                r#"{"error":"Payload too large"}"#,
                false,
            );
        }

        let mut buf = vec![0u8; len];
        if reader.read_exact(&mut buf).is_err() {
            return write_json(
                writer,
                "400 Bad Request",
                r#"{"error":"Incomplete request body"}"#,
                false,
            );
        }

        let body = match String::from_utf8(buf) {
            Ok(s) => s,
            Err(_) => {
                return write_json(
                    writer,
                    "400 Bad Request",
                    r#"{"error":"Body must be valid UTF-8"}"#,
                    false,
                );
            }
        };

        if !is_json_object(&body) {
            return write_json(
                writer,
                "400 Bad Request",
                r#"{"error":"State must be a JSON object"}"#,
                false,
            );
        }

        if let Err(err) = write_state_atomic(state, &body) {
            eprintln!("Failed to save state: {}", err);
            return write_json(
                writer,
                "500 Internal Server Error",
                r#"{"error":"Failed to save state"}"#,
                false,
            );
        }

        return write_json(writer, "200 OK", r#"{"ok":true}"#, false);
    }

    if method == "GET" || head_only {
        return serve_static(&mut writer, &state.public_dir, path_only, head_only);
    }

    write_response(
        &mut writer,
        "405 Method Not Allowed",
        "text/plain; charset=utf-8",
        "no-store",
        b"Method Not Allowed",
        false,
    )
}

fn read_state(state: &AppState) -> String {
    let _guard = state.file_lock.lock().unwrap_or_else(|e| e.into_inner());
    match fs::read_to_string(&state.state_file) {
        Ok(contents) => {
            if is_json_object(&contents) {
                contents
            } else {
                "{}".to_string()
            }
        }
        Err(_) => "{}".to_string(),
    }
}

fn write_state_atomic(state: &AppState, json: &str) -> std::io::Result<()> {
    let _guard = state.file_lock.lock().unwrap_or_else(|e| e.into_inner());
    fs::create_dir_all(&state.data_dir)?;

    let nanos = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .as_nanos();
    let tmp_name = format!("progress.{}.{}.tmp", std::process::id(), nanos);
    let tmp_path = state.data_dir.join(tmp_name);

    {
        let mut file = fs::File::create(&tmp_path)?;
        file.write_all(json.as_bytes())?;
        file.sync_all()?;
    }

    if let Err(err) = fs::rename(&tmp_path, &state.state_file) {
        let _ = fs::remove_file(&tmp_path);
        return Err(err);
    }
    Ok(())
}

fn serve_static(
    writer: &mut &TcpStream,
    public_dir: &Path,
    url_path: &str,
    head_only: bool,
) -> std::io::Result<()> {
    let decoded = match percent_decode(url_path) {
        Some(s) => s,
        None => {
            return write_response(
                writer,
                "400 Bad Request",
                "text/plain; charset=utf-8",
                "no-store",
                b"Bad Request",
                head_only,
            );
        }
    };

    let mut target = match safe_resolve_path(public_dir, &decoded) {
        Some(p) => p,
        None => {
            return write_response(
                writer,
                "403 Forbidden",
                "text/plain; charset=utf-8",
                "no-store",
                b"Forbidden",
                head_only,
            );
        }
    };

    let exists_file = target.is_file();
    if !exists_file {
        if target.extension().is_none() {
            target = public_dir.join("index.html");
            if !target.is_file() {
                return write_response(
                    writer,
                    "404 Not Found",
                    "text/plain; charset=utf-8",
                    "no-store",
                    b"Not Found",
                    head_only,
                );
            }
        } else {
            return write_response(
                writer,
                "404 Not Found",
                "text/plain; charset=utf-8",
                "no-store",
                b"Not Found",
                head_only,
            );
        }
    }

    let body = fs::read(&target)?;
    let ext = target
        .extension()
        .and_then(|e| e.to_str())
        .map(|s| s.to_ascii_lowercase())
        .unwrap_or_default();
    let mime = mime_type(&ext);
    let file_name = target.file_name().and_then(|n| n.to_str()).unwrap_or("");
    let cache = if matches!(ext.as_str(), "html" | "js" | "mjs" | "css" | "json")
        || file_name == "sw.js"
    {
        "no-cache"
    } else {
        "public, max-age=3600"
    };

    write_response(writer, "200 OK", mime, cache, &body, head_only)
}

fn write_json(
    mut writer: &TcpStream,
    status: &str,
    body: &str,
    head_only: bool,
) -> std::io::Result<()> {
    write_response(
        &mut writer,
        status,
        "application/json; charset=utf-8",
        "no-store",
        body.as_bytes(),
        head_only,
    )
}

fn write_response(
    writer: &mut &TcpStream,
    status: &str,
    content_type: &str,
    cache_control: &str,
    body: &[u8],
    head_only: bool,
) -> std::io::Result<()> {
    let header = format!(
        "HTTP/1.1 {}\r\nContent-Type: {}\r\nCache-Control: {}\r\nContent-Length: {}\r\nConnection: close\r\n\r\n",
        status,
        content_type,
        cache_control,
        body.len()
    );
    writer.write_all(header.as_bytes())?;
    if !head_only {
        writer.write_all(body)?;
    }
    writer.flush()
}

fn is_json_object(s: &str) -> bool {
    let trimmed = s.trim();
    trimmed.starts_with('{') && trimmed.ends_with('}')
}

fn percent_decode(input: &str) -> Option<String> {
    let bytes = input.as_bytes();
    let mut out = Vec::with_capacity(bytes.len());
    let mut i = 0;
    while i < bytes.len() {
        if bytes[i] == b'%' {
            if i + 2 >= bytes.len() {
                return None;
            }
            let hi = hex_val(bytes[i + 1])?;
            let lo = hex_val(bytes[i + 2])?;
            out.push((hi << 4) | lo);
            i += 3;
        } else {
            out.push(bytes[i]);
            i += 1;
        }
    }
    String::from_utf8(out).ok()
}

fn hex_val(b: u8) -> Option<u8> {
    match b {
        b'0'..=b'9' => Some(b - b'0'),
        b'a'..=b'f' => Some(b - b'a' + 10),
        b'A'..=b'F' => Some(b - b'A' + 10),
        _ => None,
    }
}

fn safe_resolve_path(public_dir: &Path, decoded_path: &str) -> Option<PathBuf> {
    if decoded_path.contains('\0') || decoded_path.contains('\\') {
        return None;
    }

    let trimmed = if decoded_path == "/" || decoded_path.is_empty() {
        "index.html"
    } else {
        decoded_path.trim_start_matches('/')
    };

    let mut result = public_dir.to_path_buf();
    for comp in Path::new(trimmed).components() {
        match comp {
            Component::Normal(seg) => result.push(seg),
            Component::CurDir => {}
            Component::ParentDir | Component::RootDir | Component::Prefix(_) => return None,
        }
    }
    Some(result)
}

fn mime_type(ext: &str) -> &'static str {
    match ext {
        "html" => "text/html; charset=utf-8",
        "css" => "text/css; charset=utf-8",
        "js" | "mjs" => "text/javascript; charset=utf-8",
        "json" => "application/json; charset=utf-8",
        "svg" => "image/svg+xml",
        "png" => "image/png",
        "ico" => "image/x-icon",
        "webp" => "image/webp",
        _ => "application/octet-stream",
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_percent_decode() {
        assert_eq!(percent_decode("/js/app.js").as_deref(), Some("/js/app.js"));
        assert_eq!(percent_decode("/a%20b").as_deref(), Some("/a b"));
        assert_eq!(percent_decode("/bad%2"), None);
    }

    #[test]
    fn test_safe_resolve_path() {
        let base = Path::new("/app/public");
        assert_eq!(
            safe_resolve_path(base, "/"),
            Some(PathBuf::from("/app/public/index.html"))
        );
        assert_eq!(
            safe_resolve_path(base, "/js/app.js"),
            Some(PathBuf::from("/app/public/js/app.js"))
        );
        assert_eq!(safe_resolve_path(base, "/../etc/passwd"), None);
        assert_eq!(safe_resolve_path(base, "/foo\\bar"), None);
        assert_eq!(safe_resolve_path(base, "/foo\0bar"), None);
    }

    #[test]
    fn test_mime_type() {
        assert_eq!(mime_type("html"), "text/html; charset=utf-8");
        assert_eq!(mime_type("js"), "text/javascript; charset=utf-8");
        assert_eq!(mime_type("svg"), "image/svg+xml");
        assert_eq!(mime_type("bin"), "application/octet-stream");
    }

    #[test]
    fn test_is_json_object() {
        assert!(is_json_object(r#" {"ok":true} "#));
        assert!(!is_json_object("[]"));
        assert!(!is_json_object("hello"));
    }
}

