# syntax=docker/dockerfile:1
# Multi-stage container build for blood-net-tools (unified `bnet` + all 20 standalone `*cli` native Blood binaries)

FROM debian:bookworm-slim AS builder

ARG BLOOD_VERSION=0.0.30
ARG TARGETARCH=amd64

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
       ca-certificates clang-19 curl git libc6-dev lld-19 \
    && rm -rf /var/lib/apt/lists/*

RUN set -eu; \
    case "${TARGETARCH}" in \
      amd64) host="linux-x86_64" ;; \
      arm64) host="linux-arm64" ;; \
      *) echo "Unsupported TARGETARCH: ${TARGETARCH}" >&2; exit 1 ;; \
    esac; \
    archive="blood-${BLOOD_VERSION}-${host}.tar.gz"; \
    base="https://github.com/anomalyco/blood/releases/download/v${BLOOD_VERSION}"; \
    tmp="$(mktemp -d)"; \
    curl -fsSL "${base}/${archive}" -o "${tmp}/${archive}"; \
    curl -fsSL "${base}/SHA256SUMS.txt" -o "${tmp}/SHA256SUMS.txt"; \
    (cd "${tmp}" && grep "  ${archive}\$" SHA256SUMS.txt > archive.sha256 && sha256sum -c archive.sha256); \
    mkdir -p /opt/blood; \
    tar -xzf "${tmp}/${archive}" -C /opt/blood; \
    rm -rf "${tmp}"

ENV PATH="/opt/blood:${PATH}"
ENV BLOOD_CC="clang-19"
WORKDIR /src
COPY . .

RUN set -eu; \
    mkdir -p /out; \
    blood pkg fetch; \
    blood check --frozen; \
    for dir in apps/*; do \
      [ -d "${dir}" ] && [ -f "${dir}/package.blood" ] || continue; \
      app="$(basename "${dir}")"; \
      blood build --release --frozen "${app}.main" -o "/out/${app}"; \
    done; \
    /out/bnet --version

FROM debian:bookworm-slim AS runtime

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
       ca-certificates openssh-client \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd --gid 10001 bnet \
    && useradd --uid 10001 --gid 10001 --home-dir /home/bnet --create-home --shell /usr/sbin/nologin bnet

COPY --from=builder /out/ /usr/local/bin/

USER 10001:10001
WORKDIR /home/bnet

ENTRYPOINT ["/usr/local/bin/bnet"]
CMD ["list"]
