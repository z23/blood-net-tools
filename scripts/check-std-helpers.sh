#!/usr/bin/env bash
# Rejects hand-rolled ASCII lowercasing and hex encoding/nibble helpers in apps/ and pkg/.
# Blood's standard library provides:
#   - str.lower()                (std.text.lower)
#   - std.enc.hex_str(bytes)     (and std.enc.hex_str_in / std.text.push_hex_u64)
#   - std.enc.hex_nibble(byte)   (and std.enc.hex_decode_vec)
set -euo pipefail

fail=0

report() {
    local pattern="$1"
    local advice="$2"
    local matches
    matches="$(grep -Enr --include='*.blood' "$pattern" apps/ pkg/ || true)"
    if [[ -n "$matches" ]]; then
        echo "ERROR: hand-rolled stdlib helper detected — ${advice}" >&2
        echo "$matches" >&2
        echo >&2
        fail=1
    fi
}

report '(^|[^A-Za-z0-9_])fn ascii_lower\(' \
    'use Blood stdlib `s.lower()` (`std.text.lower`) instead of defining `ascii_lower`'

report '(^|[^A-Za-z0-9_])const HEX_DIGITS([^A-Za-z0-9_]|$)' \
    'use `std.enc.hex_str(bytes)` or `std.text.push_hex_u64(mut s, x, width)` instead of a `HEX_DIGITS` table'

report '(^|[^A-Za-z0-9_])fn (hex_encode|hex_nibble)\(' \
    'use `std.enc.hex_str(bytes)` or `std.text.push_hex_u64(mut s, x, width)` instead of hand-rolling hex encoding'

report '(^|[^A-Za-z0-9_])fn (parse_hex_nibble|nibble_val|test_hex_nibble)\(' \
    'use `std.enc.hex_nibble(b)` (or `std.enc.hex_decode_vec(s)`) instead of hand-rolling nibble parsing'

if [[ "$fail" -ne 0 ]]; then
    exit 1
fi

echo "ok: no hand-rolled stdlib text/hex helpers in apps/ and pkg/"
