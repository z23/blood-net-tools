# blood-net-tools

ISP & network operations CLI tools built in [Blood](https://github.com/anomalyco/blood) on top of [`z23/blood-net`](https://github.com/z23/blood-net).

Designed for network engineers who want crisp one-liners for day-to-day triage alongside deep wire-level visibility (`--dry-run`, `--hex`, `--json`, raw options/VSAs/OIDs/regex overrides, and script-friendly exit codes).

## Tools

| Binary | Path | Built on | What it does |
| --- | --- | --- | --- |
| **`radcli`** | `apps/radcli` | `net.radius` | RADIUS AAA (`auth` PAP/CHAP/MAC, `status`, `acct`) & RFC 5176 BNG `coa` / `disconnect` (PoD) with Cisco ASR 9000 (IOS-XR BNG) and 6WIND VSR vBNG presets & VSA dictionaries |
| **`dhcpcli`** | `apps/dhcpcli` | `net.dhcp` | Relay-simulated DHCPv4 (`discover`, `dora`, `request`, `release`, `inform`, RFC 4388 `leasequery`) with full Option 82 / 119 / 121, plus DHCPv6 (`solicit`, `sarr`, `IA_NA`, `IA_PD`, `Relay-Forw` + Options 18/37/79) |
| **`taccli`** | `apps/taccli` | `net.tacacs` | RFC 8907 TACACS+ `authen` (ASCII/PAP), `author` (shell & automatic `--cmd` AV-pair splitting), `acct`, and combined `check` with cleartext + obfuscated hex inspection |
| **`snmpcli`** | `apps/snmpcli` | `net.snmp` | SNMPv1/v2c `get`, `next`, `bulk`, `walk`, one-liner `sysinfo` & `ifaces` counter tables, built-in ISP symbolic MIBs (`IF-MIB`, `BGP4-MIB`, `ENTITY-MIB`, Cisco/Juniper/6WIND), and ASN.1 BER inspection |
| **`sshcli`** | `apps/sshcli` | `net.cli` | Multi-vendor NOS SSH/PTY runner (`run`, `config`, `interact`, `profiles`) covering Cisco IOS/NX-OS/IOS-XR (ASR 9k), 6WIND VSR, Arista EOS, Juniper Junos, MikroTik, Nokia SR OS, VyOS & Linux with `--legacy-ssh` and `--parse-table` |

## Consistent Conventions Across All Tools

- **Secrets from env vars by default:** `RADIUS_SECRET`, `TACACS_SECRET`, `SNMP_COMMUNITY`, `SSH_PASSWORD`, `SSH_ENABLE_SECRET` (or `--*-env <VAR>`), avoiding shell-history leaks.
- **Safe previewing:** Every tool supports `--dry-run` (build/encode/sign and inspect the exact packet or SSH command without touching live gear).
- **Wire-level inspection:** `--hex` prints raw packet bytes (cleartext + obfuscated for TACACS+, BER for SNMP, full UDP frames for RADIUS/DHCP), and `--json` emits clean machine-readable JSON.
- **Built-in reference catalogs:** `radcli dict`, `dhcpcli options`, `snmpcli mibs`, `sshcli profiles` (all accept an optional substring filter).
- **Consistent exit codes:** `0` positive/ok, `1` CLI/parse error, `2` protocol reject/NAK/denied/error-marker, `3` network/DNS/timeout/crypto error.

## Building & Installing

```sh
# Check, lint, and test all 5 tools (including live loopback UDP/TCP/PTY tests)
blood check
blood lint
blood test

# Build standalone native binaries
mkdir -p target
for app in radcli dhcpcli taccli snmpcli sshcli; do
  blood build "${app}.main" -o "target/${app}"
done

# Optional: install onto $PATH
install -m 0755 target/{radcli,dhcpcli,taccli,snmpcli,sshcli} ~/.local/bin/
```

## Quick Examples

### `radcli` — RADIUS AAA & BNG CoA / Disconnect
```sh
export RADIUS_SECRET='shared-secret'
radcli auth aaa.example.net -u alice@isp.net --password-env RADIUS_PASSWORD --nas-id bng-01
radcli status aaa.example.net --json
radcli coa 198.51.100.1:1700 --session-id 00001234 --event-timestamp --preset asr9k-qos:100M_IN:500M_OUT --dry-run
radcli coa 198.51.100.2:3799 --session-id 9a8b7c --preset '6wind-limit:out=500 500 500 500 mbps' --preset 6wind-qos:GOLD_500M
radcli disconnect 198.51.100.2 --session-id 9a8b7c --framed-ip 100.64.10.42
```

### `dhcpcli` — DHCPv4/v6 DORA, SARR, Option 82 & RFC 4388 Leasequery
```sh
# Simulated BNG-relayed DHCPv4 DORA with Cisco dot-MAC + Option 82 (Circuit-ID, VRF)
dhcpcli dora 192.0.2.50 --mac aabb.ccdd.eeff --giaddr 100.64.20.1 --circuit-id "olt01 eth 1/1/01:100" --vrf RESIDENTIAL

# RFC 4388 Leasequery by IP or MAC
dhcpcli lq 192.0.2.50 --ip 100.64.20.99 --giaddr 100.64.20.1

# Relayed DHCPv6 SARR requesting IA_NA + IA_PD /56 with Interface-ID & Remote-ID
dhcpcli sarr '[2001:db8::50]:547' --mac aa:bb:cc:dd:ee:ff --pd-hint 56 \
  --relay-link 2001:db8:100::1 --relay-peer fe80::1 --interface-id "bng01:vlan200" --v6-remote-id 7336:cust42
```

### `taccli` — TACACS+ Authen, Author & Acct
```sh
export TACACS_SECRET='shared-tacacs-key'
taccli check 192.0.2.49 -u ops --password-env OPS_PASS --shell
taccli author 192.0.2.49 -u ops --cmd "show bgp ipv4 unicast summary"
taccli acct 192.0.2.49 -u ops --stop --task-id 42 --cmd "clear bgp 198.51.100.2"
```

### `snmpcli` — SNMPv1/v2c Poller & Interface Tables
```sh
export SNMP_COMMUNITY='isp-ro'
snmpcli sysinfo bng-syd01.example.net
snmpcli ifaces bng-syd01.example.net
snmpcli walk bng-syd01.example.net bgpPeerState
snmpcli get bng-syd01.example.net IF-MIB::ifHCInOctets.101 1.3.6.1.4.1.9.9.109.1.1.1.1.8.1 --dry-run --hex
```

### `sshcli` — Multi-Vendor NOS SSH/PTY Runner
```sh
sshcli run bng-syd01.example.net --platform asr9k -u ops --parse-table "show ipv4 interface brief"
sshcli run vbng-mel01.example.net --platform 6wind -u ops -J bastion.example.net "show state"
sshcli config pe-edge01.example.net --platform ios -u ops --legacy-ssh -f changes.cfg
sshcli profiles
```
