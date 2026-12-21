// Singleton workout timer controller:
// supports Countdown (rest/hold/stretch), Interval (Wednesday VO2max), and Stopwatch (Balance test).
// Uses Web Audio API chimes + vibration (no external audio files needed).

let audioCtx = null;

function ensureAudio() {
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
}

export function playTone(freq = 880, duration = 0.14, count = 1, gap = 0.1) {
  try {
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    for (let i = 0; i < count; i++) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * (duration + gap));
      gain.gain.setValueAtTime(0.001, now + i * (duration + gap));
      gain.gain.exponentialRampToValueAtTime(0.18, now + i * (duration + gap) + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * (duration + gap) + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * (duration + gap));
      osc.stop(now + i * (duration + gap) + duration + 0.02);
    }
  } catch {
    // Ignore audio errors on restricted devices
  }
}

function vibrate(pattern) {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    // Ignore
  }
}

export function formatTime(totalSec) {
  const s = Math.max(0, Math.round(totalSec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export class WorkoutTimer {
  constructor(onUpdate) {
    this.onUpdate = onUpdate;
    this.raf = null;
    this.reset();
  }

  reset() {
    this.stopLoop();
    this.active = false;
    this.mode = null; // 'countdown' | 'interval' | 'stopwatch'
    this.label = '';
    this.paused = false;
    this.done = false;
    this.remaining = 0;
    this.total = 0;
    this.elapsed = 0;
    this.lastTick = 0;
    // Interval specific
    this.interval = null; // { reps, workSec, restSec, speedLabel, restSpeedLabel, round, phase: 'work'|'rest' }
    this.emit();
  }

  stopLoop() {
    if (this.raf) {
      cancelAnimationFrame(this.raf);
      this.raf = null;
    }
  }

  emit() {
    this.onUpdate(this.getSnapshot());
  }

  getSnapshot() {
    return {
      active: this.active,
      mode: this.mode,
      label: this.label,
      paused: this.paused,
      done: this.done,
      remaining: this.remaining,
      total: this.total,
      elapsed: this.elapsed,
      interval: this.interval ? { ...this.interval } : null,
    };
  }

  startCountdown(seconds, label = 'Timer') {
    ensureAudio();
    this.stopLoop();
    this.active = true;
    this.mode = 'countdown';
    this.label = label;
    this.paused = false;
    this.done = false;
    this.remaining = seconds;
    this.total = seconds;
    this.interval = null;
    this.lastTick = performance.now();
    playTone(660, 0.08, 1);
    this.loop();
    this.emit();
  }

  startInterval(preset, label = 'Interval VO2max') {
    ensureAudio();
    this.stopLoop();
    this.active = true;
    this.mode = 'interval';
    this.label = label;
    this.paused = false;
    this.done = false;
    this.interval = {
      reps: preset.reps,
      workSec: preset.workSec,
      restSec: preset.restSec,
      speedLabel: preset.speedLabel,
      restSpeedLabel: preset.restSpeedLabel || '4,5–5,0 km/j',
      round: 1,
      phase: 'work',
    };
    this.remaining = preset.workSec;
    this.total = preset.workSec;
    this.lastTick = performance.now();
    playTone(880, 0.12, 2, 0.08);
    vibrate([120, 60, 120]);
    this.loop();
    this.emit();
  }

  startStopwatch(label = 'Stopwatch', targetSec = 60) {
    ensureAudio();
    this.stopLoop();
    this.active = true;
    this.mode = 'stopwatch';
    this.label = label;
    this.paused = false;
    this.done = false;
    this.elapsed = 0;
    this.total = targetSec;
    this.interval = null;
    this.lastTick = performance.now();
    this.loop();
    this.emit();
  }

  togglePause() {
    if (!this.active || this.done) return;
    this.paused = !this.paused;
    if (!this.paused) {
      this.lastTick = performance.now();
      this.loop();
    } else {
      this.stopLoop();
    }
    this.emit();
  }

  addSeconds(delta) {
    if (!this.active || this.mode === 'stopwatch' || this.done) return;
    this.remaining = Math.max(1, this.remaining + delta);
    this.total = Math.max(this.total, this.remaining);
    this.emit();
  }

  skipPhase() {
    if (!this.active || this.mode !== 'interval' || this.done) return;
    this.advanceIntervalPhase();
    this.emit();
  }

  advanceIntervalPhase() {
    const iv = this.interval;
    if (iv.phase === 'work') {
      if (iv.round >= iv.reps) {
        this.done = true;
        this.remaining = 0;
        this.stopLoop();
        playTone(1046, 0.16, 3, 0.1);
        vibrate([200, 100, 200, 100, 300]);
        return;
      }
      iv.phase = 'rest';
      this.remaining = iv.restSec;
      this.total = iv.restSec;
      playTone(520, 0.18, 2, 0.1);
      vibrate([180, 80, 180]);
    } else {
      iv.round += 1;
      iv.phase = 'work';
      this.remaining = iv.workSec;
      this.total = iv.workSec;
      playTone(880, 0.14, 2, 0.08);
      vibrate([120, 60, 120]);
    }
  }

  loop() {
    let lastEmitSec = -1;
    const step = (now) => {
      if (!this.active || this.paused || this.done) return;
      const dt = (now - this.lastTick) / 1000;
      this.lastTick = now;

      if (this.mode === 'stopwatch') {
        const prevWhole = Math.floor(this.elapsed);
        this.elapsed += dt;
        const currWhole = Math.floor(this.elapsed);
        if (currWhole === this.total && prevWhole < this.total) {
          playTone(1046, 0.15, 2, 0.08);
          vibrate([150, 80, 150]);
        }
        if (currWhole !== lastEmitSec || dt > 0.2) {
          lastEmitSec = currWhole;
          this.emit();
        }
      } else {
        const prevCeil = Math.ceil(this.remaining);
        this.remaining -= dt;
        const currCeil = Math.ceil(this.remaining);
        // 3-2-1 countdown beep
        if (currCeil <= 3 && currCeil >= 1 && currCeil < prevCeil) {
          playTone(587, 0.06, 1);
        }
        if (this.remaining <= 0) {
          if (this.mode === 'interval') {
            this.advanceIntervalPhase();
            this.emit();
          } else {
            this.remaining = 0;
            this.done = true;
            this.stopLoop();
            playTone(988, 0.16, 3, 0.1);
            vibrate([200, 100, 200]);
            this.emit();
            return;
          }
        } else if (currCeil !== lastEmitSec) {
          lastEmitSec = currCeil;
          this.emit();
        }
      }

      this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }
}

