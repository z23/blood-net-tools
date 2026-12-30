#!/usr/bin/env bash
# Rejects hand-rolled target host[:port] parsing and direct DNS resolution in CLI apps and tool packages.
# Use the shared `cliutil` package (`pkg/cliutil`):
#   - cliutil.split_host_port(target, default_port, port_override)
#   - cliutil.resolve_target(target, default_port, port_override)
set -euo pipefail

fail=0

tool_dirs=()
for d in apps/* pkg/*; do
    [[ -d "$d" ]] || continue
    [[ "$d" == "pkg/cliutil" ]] && continue
    tool_dirs+=("$d")
done

report() {
    local pattern="$1"
    local advice="$2"
    local matches
    matches="$(grep -Enr --include='*.blood' "$pattern" "${tool_dirs[@]}" || true)"
    if [[ -n "$matches" ]]; then
        echo "ERROR: hand-rolled target resolution detected — ${advice}" >&2
        echo "$matches" >&2
        echo >&2
        fail=1
    fi
}

report '(^|[^A-Za-z0-9_])fn (split_host_port|resolve_target|resolve_target_with_port|resolve_server|resolve_peer|resolve_rtr_target)\(' \
    'use `cliutil.split_host_port` / `cliutil.resolve_target` from `pkg/cliutil` instead of hand-rolling target parsing/resolution'

report 'std\.sys\.Dns\.resolve\(' \
    'use `cliutil.resolve_target` from `pkg/cliutil` instead of calling `std.sys.Dns.resolve` directly in `apps/` or `pkg/`'

if [[ "$fail" -ne 0 ]]; then
    exit 1
fi

echo "ok: all apps and tool packages use pkg/cliutil for target parsing and DNS resolution"
