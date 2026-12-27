# blood-net-tools

ISP & network operations CLI clients built in [Blood](https://github.com/anomalyco/blood) on top of [`z23/blood-net`](https://github.com/z23/blood-net).

## Applications

| App | Path | Description |
| --- | --- | --- |
| `radcli` | `apps/radcli` | RADIUS AAA test client & RFC 5176 BNG CoA / Disconnect (PoD) operator tool with Cisco ASR 9000 (IOS-XR BNG) and 6WIND VSR vBNG presets & dictionaries |

## Building & Running

```sh
# Run tests across the workspace
blood test

# Build the standalone radcli binary
blood build radcli.main -o target/radcli

# Run directly
blood run radcli.main -- help
```

## Quick Examples (`radcli`)

```sh
# 1. PAP Access-Request against an AAA server (secret from RADIUS_SECRET env var)
export RADIUS_SECRET='shared-secret'
radcli auth aaa.example.net --user alice@isp.net --password-env RADIUS_PASSWORD --nas-id bng-01

# 2. CHAP Access-Request
radcli auth 192.0.2.10 --user alice@isp.net --password 'secret' --chap

# 3. Preview a Cisco ASR 9000 IOS-XR BNG QoS CoA without transmitting (--dry-run)
radcli coa 198.51.100.1:1700 --session-id 00001234 --preset asr9k-qos:100M_IN:500M_OUT --dry-run

# 4. Send a Cisco ASR 9000 IOS-XR BNG session logoff or reauthentication CoA
radcli coa 198.51.100.1:1700 --session-id 00001234 --preset asr9k-reauth
radcli coa 198.51.100.1:1700 --session-id 00001234 --preset asr9k-logoff

# 5. Send a 6WIND VSR vBNG traffic-limit or HQoS template CoA
radcli coa 198.51.100.2:3799 --session-id 9a8b7c --preset 6wind-limit:in=50 50 50 50 mbps --preset 6wind-limit:out=500 500 500 500 mbps
radcli coa 198.51.100.2:3799 --session-id 9a8b7c --preset 6wind-qos:GOLD_500M

# 6. Send a standard RFC 5176 Disconnect-Request (PoD) to a BNG
radcli disconnect 198.51.100.2 --session-id 9a8b7c --framed-ip 100.64.10.42

# 7. RFC 5997 Status-Server health check (with JSON output)
radcli status aaa.example.net --json

# 8. Pipe radclient-style attribute lists on stdin or from a file
printf 'Acct-Session-Id = "00001234"\nCisco-AVPair += "subscriber:command=activate-service"\nCisco-AVPair += "subscriber:service-name=IPV6_TURBO"\n' \
  | radcli coa 198.51.100.1:1700 --stdin
```
