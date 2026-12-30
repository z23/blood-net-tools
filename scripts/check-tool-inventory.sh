#!/usr/bin/env bash
# Verifies that the standalone CLI inventory is 1-to-1 in sync across:
#   1. apps/* (excluding bnet)           — standalone binary packages on disk
#   2. pkg/* (excluding cliutil)         — shared tool library packages on disk
#   3. apps/bnet/package.blood           — bnet path dependencies
#   4. apps/bnet/main.blood              — tool_catalog() binary entries
#   5. docs/app.js                       — TOOLS catalog entries
#   6. .github/workflows/ci.yml          — standalone binary smoke tests
set -euo pipefail

fail=0

disk_tools="$(
    for d in apps/*; do
        [[ -d "$d" && -f "$d/package.blood" ]] || continue
        name="$(basename "$d")"
        [[ "$name" == "bnet" ]] && continue
        echo "$name"
    done | LC_ALL=C sort -u
)"

check_list() {
    local label="$1"
    local actual="$2"
    local missing extra
    missing="$(comm -23 <(printf '%s\n' "$disk_tools") <(printf '%s\n' "$actual"))"
    extra="$(comm -13 <(printf '%s\n' "$disk_tools") <(printf '%s\n' "$actual"))"
    if [[ -n "$missing" || -n "$extra" ]]; then
        echo "ERROR: tool inventory drift in ${label} (expected to match apps/* excluding bnet)" >&2
        if [[ -n "$missing" ]]; then
            echo "  missing from ${label}:" >&2
            printf '%s\n' "$missing" | sed 's/^/    - /' >&2
        fi
        if [[ -n "$extra" ]]; then
            echo "  extra in ${label}:" >&2
            printf '%s\n' "$extra" | sed 's/^/    - /' >&2
        fi
        echo >&2
        fail=1
    fi
}

pkg_tools="$(
    for d in pkg/*; do
        [[ -d "$d" && -f "$d/package.blood" ]] || continue
        name="$(basename "$d")"
        [[ "$name" == "cliutil" ]] && continue
        echo "$name"
    done | LC_ALL=C sort -u
)"
check_list "pkg/* (tool library packages)" "$pkg_tools"

bnet_deps="$(
    sed -nE 's|.*source: \.Path \{ path: "\.\./\.\./pkg/([^"/]+)" \}.*|\1|p' apps/bnet/package.blood \
        | LC_ALL=C sort -u
)"
check_list "apps/bnet/package.blood (workspace path deps)" "$bnet_deps"

bnet_catalog="$(
    sed -nE 's/^[[:space:]]*binary:[[:space:]]*"([^"]+)".*/\1/p' apps/bnet/main.blood \
        | LC_ALL=C sort -u
)"
check_list "apps/bnet/main.blood (tool_catalog binaries)" "$bnet_catalog"

docs_tools="$(
    sed -nE 's/^[[:space:]]*path:[[:space:]]*"apps\/([^"]+)".*/\1/p' docs/app.js \
        | LC_ALL=C sort -u
)"
check_list "docs/app.js (TOOLS catalog)" "$docs_tools"

ci_smoke="$(
    sed -nE 's/.*\/tmp\/blood-net-tools-bin\/([a-z0-9_-]+)[[:space:]].*/\1/p' .github/workflows/ci.yml \
        | grep -v '^bnet$' \
        | LC_ALL=C sort -u
)"
check_list ".github/workflows/ci.yml (standalone smoke tests)" "$ci_smoke"

if [[ "$fail" -ne 0 ]]; then
    exit 1
fi

count="$(printf '%s\n' "$disk_tools" | wc -l | tr -d ' ')"
echo "ok: tool inventory in sync across apps/*, pkg/*, bnet, docs/app.js, and CI (${count} tools)"
