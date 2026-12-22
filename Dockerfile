FROM rust:1-alpine AS builder

WORKDIR /app
RUN apk add --no-cache musl-dev

COPY Cargo.toml ./
COPY src ./src
RUN cargo build --release

FROM alpine:3.21

WORKDIR /app
COPY --from=builder /app/target/release/gym-schedule-server ./gym-schedule-server
COPY public ./public

ENV PORT=3000
ENV HOST=0.0.0.0
ENV DATA_DIR=/data

VOLUME ["/data"]
EXPOSE 3000

CMD ["./gym-schedule-server"]
