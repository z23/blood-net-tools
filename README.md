# blood-net-tools

ISP & network operations CLI suite built in [Blood](https://github.com/anomalyco/blood) on top of [`z23/blood-net`](https://github.com/z23/blood-net).

Designed for network engineers who want crisp one-liners for day-to-day triage alongside deep wire-level visibility (`--dry-run`, `--hex`, `--json`, raw protocol overrides, env-var secrets, built-in reference catalogs, and script-friendly exit codes).

## Tools (15 Native CLIs)

### AAA, Subscriber & Access
| Binary | Path | Built on | What it does |
| --- | --- | --- | --- |
| **`radcli`** | `apps/radcli` | `net.radius` | RADIUS AAA (`auth` PAP/CHAP/MAC, `status`, `acct`) & RFC 5176 BNG `coa` / `disconnect` (PoD) with Cisco ASR 9000 (IOS-XR BNG) and 6WIND VSR vBNG presets & VSA dictionaries |
| **`dhcpcli`** | `apps/dhcpcli` | `net.dhcp` | Relay-simulated DHCPv4 (`discover`, `dora`, `request`, `release`, `inform`, RFC 4388 `leasequery`) with full Option 82 / 119 / 121, plus DHCPv6 (`solicit`, `sarr`, `IA_NA`, `IA_PD`, `Relay-Forw` + Options 18/37/79) |
| **`taccli`** | `apps/taccli` | `net.tacacs` | RFC 8907 TACACS+ `authen` (ASCII/PAP), `author` (shell & automatic `--cmd` AV-pair splitting), `acct`, and combined `check` with cleartext + obfuscated hex inspection |

### Device Management & Automation
| Binary | Path | Built on | What it does |
| --- | --- | --- | --- |
| **`sshcli`** | `apps/sshcli` | `net.cli` | Multi-vendor NOS SSH/PTY runner (`run`, `config`, `interact`, `profiles`) covering Cisco IOS/NX-OS/IOS-XR (ASR 9k), 6WIND VSR, Arista EOS, Juniper Junos, MikroTik, Nokia SR OS, VyOS & Linux with `--legacy-ssh` and `--parse-table` |
| **`nccli`** | `apps/nccli` | `net.netconf` | NETCONF over SSH (`caps`, `get`, `get-config`, `edit-config` with `--lock`/`--validate`/`--commit`/`--confirmed`, `validate`, `commit`, `discard`, `lock`, `unlock`, `rpc`) with 1.0/1.1 framing inspection |
| **`rccli`** | `apps/rccli` | `net.restconf` | RFC 8040 RESTCONF & RFC 8072 YANG Patch (`discover`, `yang-lib`, `get`, `create`, `replace`, `merge`, `yang-patch`, `delete`, `rpc`, `encode-key`) with Basic/Bearer auth and RFC1918 router access |
| **`gnmicli`** | `apps/gnmicli` | `net.gnmi` | OpenConfig gNMI over HTTP/2 gRPC (`caps`, `get`, `set`, `subscribe` stream/once/poll) with TLS/cleartext and Protobuf wire-hex preview |
| **`snmpcli`** | `apps/snmpcli` | `net.snmp` | SNMPv1/v2c `get`, `next`, `bulk`, `walk`, one-liner `sysinfo` & `ifaces` counter tables, built-in ISP symbolic MIBs (`IF-MIB`, `BGP4-MIB`, `ENTITY-MIB`, Cisco/Juniper/6WIND), and ASN.1 BER inspection |

### Routing, Control Plane & Core Services
| Binary | Path | Built on | What it does |
| --- | --- | --- | --- |
| **`dnscli`** | `apps/dnscli` | `net.dns` | `dig`-style DNS client (`@server name type`), automatic IPv4/IPv6 `ptr` reversal, offline hex `decode`, `--tcp`, `--dnssec`, `--edns`, `--short`, `--dry-run`, `--hex`, `--json` |
| **`bgpcli`** | `apps/bgpcli` | `net.bgp` | Live TCP BMP v3 (`bmp`) route-monitoring collector with embedded BGP UPDATE & well-known community decoding, passive BGP-4 (`listen`) speaker, and offline `--bgp`/`--bmp` hex frame decoder |
| **`bfdcli`** | `apps/bfdcli` | `net.bfd` | RFC 5880/5881/5883 BFD control-plane UDP FSM `probe` (single-hop 3784 / `--multihop` 4784, live `Down -> Up` negotiation) and offline packet `decode` |

### Flow Telemetry, Logging & Linux Kernel Networking
| Binary | Path | Built on | What it does |
| --- | --- | --- | --- |
| **`flowcli`** | `apps/flowcli` | `net.ipfix` | Live UDP IPFIX (RFC 7011), NetFlow v9, and NetFlow v5 collector (`listen`) with stateful template caching, offline `decode`, and built-in IANA IE reference (`fields`) |
| **`sflowcli`** | `apps/sflowcli` | `net.sflow` | Live UDP sFlow v5 collector (`listen`) and offline `decode` with automatic L2/VLAN/L3/L4 header summaries, BGP `ExtendedGateway` AS-path/community decoding, and 64-bit interface counter samples |
| **`syslogcli`** | `apps/syslogcli` | `net.syslog` | RFC 5424 & RFC 3164 Syslog `send` (with repeatable `--sd` structured data), filtered live UDP `listen` tailer (`--min-severity`, `--facility`, `--contains`), and offline line `decode` |
| **`nlcli`** | `apps/nlcli` | `net.netlink` | Linux `NETLINK_ROUTE` kernel inspector (`summary`, `links --stats`, `addrs`, `routes`, policy-aware FIB `route <dst>` with `--dscp`/`--dev`/`--proto`/`--dport`/`--mark`, and `neigh`) |

## Consistent Conventions Across All Tools

- **Secrets from env vars by default:** `RADIUS_SECRET`, `TACACS_SECRET`, `SNMP_COMMUNITY`, `SSH_PASSWORD`, `SSH_ENABLE_SECRET`, `RESTCONF_PASSWORD`, `RESTCONF_TOKEN`, `GNMI_PASSWORD` (or `--*-env <VAR>`), avoiding shell-history leaks.
- **Safe previewing:** Active/mutating tools support `--dry-run` (build/encode/sign and inspect the exact frame or command without touching live gear).
- **Wire-level inspection:** `--hex` prints raw wire bytes and `--json` emits clean JSON / NDJSON for `jq` pipelines.
- **Built-in reference catalogs:** `radcli dict`, `dhcpcli options`, `snmpcli mibs`, `sshcli profiles`, `flowcli fields` (all accept an optional substring filter).
- **Zero `std.Unsafe` & strict lint:** Every app passes `blood check`, `blood lint` (`0 findings`), and `blood test` across Linux and macOS.

## Building & Installing

```sh
# Check, lint, and test all 15 tools (unit + live loopback UDP/TCP/HTTP2/PTY/Netlink tests)
blood check
blood lint
blood test

# Build all 15 standalone native binaries
mkdir -p target
for app in radcli dhcpcli taccli snmpcli sshcli nccli rccli gnmicli dnscli bgpcli bfdcli flowcli sflowcli syslogcli nlcli; do
  blood build "${app}.main" -o "target/${app}"
done

# Optional: install onto $PATH
install -m 0755 target/{radcli,dhcpcli,taccli,snmpcli,sshcli,nccli,rccli,gnmicli,dnscli,bgpcli,bfdcli,flowcli,sflowcli,syslogcli,nlcli} ~/.local/bin/
```

## Quick Examples

### `radcli` — RADIUS AAA & BNG CoA / Disconnect
```sh
export RADIUS_SECRET='shared-secret'
radcli auth aaa.example.net -u alice@isp.net --password-env RADIUS_PASSWORD --nas-id bng-01
radcli coa 198.51.100.1:1700 --session-id 00001234 --event-timestamp --preset asr9k-qos:100M_IN:500M_OUT --dry-run
radcli coa 198.51.100.2:3799 --session-id 9a8b7c --preset '6wind-limit:out=500 500 500 500 mbps' --preset 6wind-qos:GOLD_500M
radcli disconnect 198.51.100.2 --session-id 9a8b7c --framed-ip 100.64.10.42
```

### `dhcpcli` — DHCPv4/v6 DORA, SARR, Option 82 & RFC 4388 Leasequery
```sh
dhcpcli dora 192.0.2.50 --mac aabb.ccdd.eeff --giaddr 100.64.20.1 --circuit-id "olt01 eth 1/1/01:100" --vrf RESIDENTIAL
dhcpcli lq 192.0.2.50 --ip 100.64.20.99 --giaddr 100.64.20.1
dhcpcli sarr '[2001:db8::50]:547' --mac aa:bb:cc:dd:ee:ff --pd-hint 56 \
  --relay-link 2001:db8:100::1 --relay-peer fe80::1 --interface-id "bng01:vlan200" --v6-remote-id 7336:cust42
```

### `taccli` — TACACS+ Authen, Author & Acct
```sh
export TACACS_SECRET='shared-tacacs-key'
taccli check 192.0.2.49 -u ops --password-env OPS_PASS --shell
taccli author 192.0.2.49 -u ops --cmd "show bgp ipv4 unicast summary"
```

### `sshcli`, `nccli`, `rccli`, `gnmicli` & `snmpcli` — Device Management
```sh
sshcli run bng-syd01.example.net --platform asr9k -u ops --parse-table "show ipv4 interface brief"
nccli edit-config pe1.example.net -u ops --target candidate -f bgp.xml --lock --validate --confirmed 120 --commit
rccli get https://pe1.example.net ietf-interfaces:interfaces --content nonconfig --pretty
gnmicli subscribe pe1.example.net:57400 '/interfaces/interface/state/counters' --sample-ms 5000 --json
snmpcli ifaces bng-syd01.example.net
```

### `dnscli`, `bgpcli` & `bfdcli` — Routing & Core Services
```sh
dnscli @1.1.1.1 example.com AAAA --dnssec
dnscli ptr @1.1.1.1 2001:4860:4860::8888 --short
bgpcli bmp --listen 0.0.0.0:11019 --json | jq .
bfdcli probe 198.51.100.1 --multihop --min-tx-ms 100 --min-rx-ms 100 --mult 3
```

### `flowcli`, `sflowcli`, `syslogcli` & `nlcli` — Telemetry, Logging & Linux Kernel
```sh
flowcli listen --ipfix --json | jq .
sflowcli listen --port 6343 --flows-only
syslogcli listen --port 1514 --min-severity warning --contains BGP
syslogcli send 192.0.2.10:514 "BGP session reset" --facility local7 --severity warning --sd origin@32473:router=bng01
nlcli summary
nlcli route 1.1.1.1 --dscp 46 --proto udp --dport 33434 --json
```
