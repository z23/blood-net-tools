# blood-net-tools

ISP & network operations CLI suite built in [Blood](https://github.com/anomalyco/blood) (`v0.0.29`) on top of [`z23/blood-net@v0.9.1`](https://github.com/z23/blood-net) ([docs](https://net-tools.bloodpkgs.org/) &middot; [libraries](https://net.bloodpkgs.org/)).

Designed for network engineers who want crisp one-liners for day-to-day triage alongside deep wire-level visibility (`--dry-run`, `--hex`, `--json`, raw protocol overrides, env-var secrets, built-in reference catalogs, and script-friendly exit codes).

## Unified CLI (`bnet`) + 15 Standalone Binaries (`*cli`)

Use **`bnet`** (`apps/bnet`) as a single multi-protocol command (`bnet rad ...`, `bnet dhcp ...`, `bnet snmp ...`, `bnet rpki ...`, `bnet nl ...`) **or** install any of the 15 standalone `*cli` executables individually — both share the exact same implementation with zero duplication.

```sh
bnet list
bnet rad coa 198.51.100.1:1700 --session-id 00001234 --preset asr9k-logoff --dry-run
bnet snmp sysinfo bng-syd01.example.net -v 3 -u netops -l authPriv -a sha256 -x aes128
bnet rpki rpki.example.net:3323 --validate 203.0.113.0/24 65001
bnet sbfd 198.51.100.1 --remote-disc 1001 --auth meticulous-sha1 --key-id 1
bnet nl route 1.1.1.1 --dscp 46 --proto udp --dport 33434
```

### Tools (15 Protocol Subcommands / Standalone CLIs)

### AAA, Subscriber & Access
| Binary | Path | Built on | What it does |
| --- | --- | --- | --- |
| **`radcli`** | `apps/radcli` | `net.radius` | RADIUS AAA (`auth` PAP/CHAP/MS-CHAPv2/EAP-MD5/MAC, `status`, `acct`) & RFC 5176 BNG `coa` / `disconnect`, Cisco ASR 9000 & 6WIND VSR presets, runtime FreeRADIUS `--dict` loader, MPPE/`Tunnel-Password` decryption, RFC 6929 Extended/EVS attrs, and `--tcp` |
| **`dhcpcli`** | `apps/dhcpcli` | `net.dhcp` | Relay-simulated DHCPv4 (`discover`, `dora`, `request`, `renew`, `rebind`, `release`, `decline`, `inform`, UDP `leasequery`, TCP RFC 6926 `bulk-lq`) with Option 82/43/125 & RFC 3118 Delayed Auth, plus DHCPv6 (`solicit`, `sarr`, `v6-renew`/`rebind`/`release`/`confirm`/`decline`/`info`, UDP `v6-lq`, TCP RFC 5460 `v6-bulk-lq`, `Relay-Forw`) |
| **`taccli`** | `apps/taccli` | `net.tacacs` | RFC 8907 TACACS+ `authen` (ASCII/PAP/CHAP/MS-CHAP/MS-CHAPv2), `enable`, `chpass`, `author` (shell & automatic `--cmd` AV-pair splitting + effective AV-pair merging), `acct`, and persistent `SINGLE_CONNECT` `check` |

### Device Management & Automation
| Binary | Path | Built on | What it does |
| --- | --- | --- | --- |
| **`sshcli`** | `apps/sshcli` | `net.cli` | Multi-vendor NOS SSH/PTY runner (`run`, `config`, `interact`, `profiles`) covering Cisco IOS/NX-OS/IOS-XR (ASR 9k), 6WIND VSR, Arista EOS, Juniper Junos, MikroTik, Nokia SR OS, VyOS & Linux with `--legacy-ssh` and `--parse-table` |
| **`nccli`** | `apps/nccli` | `net.netconf` | NETCONF over SSH (`caps` with NMDA/with-defaults detection, `get`, `get-config`, `edit-config`, RFC 8526 NMDA `get-data`/`edit-data`, RFC 5277 live `subscribe`, `copy-config`, `delete-config`, `kill-session`, `cancel-commit`, `validate`, `commit --persist`, `discard`, `lock`/`unlock`, `rpc`, `--with-defaults`) |
| **`rccli`** | `apps/rccli` | `net.restconf` | RFC 8040 RESTCONF, RFC 8072 YANG Patch (JSON & XML), RFC 8527 NMDA `--datastore`, live SSE `subscribe`, `head`, `options`, `--insert`/`--point`, `discover`, `yang-lib`, `get`/`create`/`replace`/`merge`/`delete`/`rpc`/`encode-key`, and Basic/Bearer auth |
| **`gnmicli`** | `apps/gnmicli` | `net.gnmi` | OpenConfig gNMI over HTTP/2 gRPC (`caps`, `get`, `set`, `subscribe` stream/once/poll) with TLS/cleartext and Protobuf wire-hex preview |
| **`snmpcli`** | `apps/snmpcli` | `net.snmp` | SNMPv1/v2c/**v3 USM** (`noAuthNoPriv`/`authNoPriv`/`authPriv`, MD5/SHA/AES + auto engine discovery), `get`, `next`, `bulk`, `walk`, `set`, `trap` (v1/v2c), `inform` (v2c/v3), generic `table` pivoting, `sysinfo`, `ifaces`, and merged `MibRegistry` + ISP vendor MIBs |

### Routing, Control Plane & Core Services
| Binary | Path | Built on | What it does |
| --- | --- | --- | --- |
| **`dnscli`** | `apps/dnscli` | `net.dns` | `dig`-style DNS client with zero-config `/etc/resolv.conf` default resolver, IPv4/IPv6 `ptr`, TCP `axfr`/`ixfr` zone transfers, TSIG signing & verification, full DNSSEC/SVCB/HTTPS/TLSA/SSHFP/NAPTR/EDNS0 decoding, and offline hex `decode` |
| **`bgpcli`** | `apps/bgpcli` | `net.bgp` | Live TCP BMP v3 (`bmp`) collector with stats/PeerDown/Termination decoding, RFC 4271 `Fsm` passive BGP-4 (`listen`) speaker, RPKI-RTR cache & ROV validator (`rpki`), and offline `decode` for VPNv4/v6, EVPN, FlowSpec, Add-Path, RFC 7606, BMP & RTR |
| **`bfdcli`** | `apps/bfdcli` | `net.bfd` | RFC 5880/5881/5883 BFD `probe`, RFC 7880 Seamless BFD `sbfd` initiator & live `reflector`, MD5/SHA-1 authentication with replay protection, BFD `echo`, and offline packet `decode` |

### Flow Telemetry, Logging & Linux Kernel Networking
| Binary | Path | Built on | What it does |
| --- | --- | --- | --- |
| **`flowcli`** | `apps/flowcli` | `net.ipfix` | Live UDP & `--tcp` IPFIX (RFC 7011), NetFlow v9 & NetFlow v5 collector (`listen`) with exporter-scoped SipHash `TemplateCache` (TTL expiry & withdrawals), `Mac`/`Text`/NAT/VRF summaries, offline `decode`, and IANA IE catalog (`fields`) |
| **`sflowcli`** | `apps/sflowcli` | `net.sflow` | Live UDP sFlow v5 collector (`listen`) & `decode` with tunnel-aware header decoding (QinQ, MPLS stacks, VXLAN/Geneve, GRE, inner tuples, `--show-mac`), all extended flow records (MPLS/NAT/TCP-Info/BGP), and switch/LAG/VLAN/host counter samples |
| **`syslogcli`** | `apps/syslogcli` | `net.syslog` | RFC 5424 & RFC 3164 Syslog `send` & filtered live `listen` over UDP or RFC 6587 `--tcp` (`octet`/`newline` framing), `--strict`/`--bom`, IANA `timeQuality`/`origin`/`meta` SD builders, `Filter`, and offline `decode` |
| **`nlcli`** | `apps/nlcli` | `net.netlink` | Linux `NETLINK_ROUTE` kernel inspector (`summary`, `links --stats`, `addrs`, `routes`, policy-aware FIB `route <dst>` with `--dscp`/`--dev`/`--proto`/`--dport`/`--mark`, and `neigh`) |

## Consistent Conventions Across All Tools

- **Secrets from env vars by default:** `RADIUS_SECRET`, `TACACS_SECRET`, `SNMP_COMMUNITY`, `SNMP_AUTH_PASS`, `SNMP_PRIV_PASS`, `SSH_PASSWORD`, `SSH_ENABLE_SECRET`, `RESTCONF_PASSWORD`, `RESTCONF_TOKEN`, `GNMI_PASSWORD`, `DNS_TSIG_KEY`, `BFD_AUTH_SECRET`, `DHCP_AUTH_SECRET` (or `--*-env <VAR>`), avoiding shell-history leaks.
- **Safe previewing:** Active/mutating tools support `--dry-run` (build/encode/sign and inspect the exact frame or command without touching live gear).
- **Wire-level inspection:** `--hex` prints raw wire bytes and `--json` emits clean JSON / NDJSON for `jq` pipelines.
- **Built-in reference catalogs:** `radcli dict [--dict <file>]`, `dhcpcli options`, `snmpcli mibs`, `sshcli profiles`, `flowcli fields` (all accept an optional substring filter).
- **Zero `std.Unsafe` & strict lint:** Every app passes `blood check`, `blood lint --dead` (`0 findings`), and `blood test` (94/94 tests) across Linux and macOS. `rccli`, `gnmicli`, and `bnet` wire pinned AWS-LC TLS 1.3 (`tls.awslc.Live`) at their binary roots while their `pkg/*` tool libraries stay pure Blood over `tls.Tls`.

## Building & Installing

```sh
# Check, lint, and test all 16 apps (bnet + 15 standalone CLIs)
blood check
blood lint
blood test

# Build the unified `bnet` binary (all 15 protocols in one executable)
mkdir -p target
blood build bnet.main -o target/bnet

# Build all 15 standalone native binaries as well
for app in radcli dhcpcli taccli snmpcli sshcli nccli rccli gnmicli dnscli bgpcli bfdcli flowcli sflowcli syslogcli nlcli; do
  blood build "${app}.main" -o "target/${app}"
done

# Optional: install onto $PATH
install -m 0755 target/{bnet,radcli,dhcpcli,taccli,snmpcli,sshcli,nccli,rccli,gnmicli,dnscli,bgpcli,bfdcli,flowcli,sflowcli,syslogcli,nlcli} ~/.local/bin/
```

## Quick Examples

### `radcli` — RADIUS AAA, BNG CoA / Disconnect, FreeRADIUS Dictionaries & RadSec TCP
```sh
export RADIUS_SECRET='shared-secret'
radcli auth aaa.example.net -u alice@isp.net --password-env RADIUS_PASSWORD --mschap2 --dict /usr/share/freeradius/dictionary.juniper
radcli auth aaa.example.net -u alice@isp.net --password-env RADIUS_PASSWORD --eap-md5 --tcp
radcli coa 198.51.100.1:1700 --session-id 00001234 --event-timestamp --preset asr9k-qos:100M_IN:500M_OUT --dry-run
radcli coa 198.51.100.2:3799 --session-id 9a8b7c --preset '6wind-limit:out=500 500 500 500 mbps' --preset 6wind-qos:GOLD_500M
```

### `dhcpcli` — DHCPv4/v6 DORA, SARR, Bulk Leasequery & RFC 3118 Auth
```sh
dhcpcli dora 192.0.2.50 --mac aabb.ccdd.eeff --giaddr 100.64.20.1 --circuit-id "olt01 eth 1/1/01:100" --vrf RESIDENTIAL
dhcpcli bulk-lq 192.0.2.50 --remote-id "bng-syd01" --json
dhcpcli v6-lq '[2001:db8::50]:547' --ip 2001:db8:100::42
dhcpcli sarr '[2001:db8::50]:547' --mac aa:bb:cc:dd:ee:ff --pd-hint 56 \
  --relay-link 2001:db8:100::1 --relay-peer fe80::1 --interface-id "bng01:vlan200" --v6-remote-id 7336:cust42
```

### `taccli` — TACACS+ Authen (CHAP/MS-CHAPv2), `SINGLE_CONNECT`, Enable & Chpass
```sh
export TACACS_SECRET='shared-tacacs-key'
taccli check 192.0.2.49 -u ops --password-env OPS_PASS --chap --single-connect --cmd "show bgp summary"
taccli enable 192.0.2.49 -u ops --password-env ENABLE_PASS --priv-lvl 15
```

### `snmpcli` — SNMPv1/v2c/v3 USM, Set, Trap/Inform & Table Pivoting
```sh
snmpcli sysinfo bng-syd01.example.net -v 3 -u netops -l authPriv -a sha256 -x aes128
snmpcli table bng-syd01.example.net bgpPeerEntry -v 3 -u netops
snmpcli set pe1.example.net ifAlias.101=s:"Transit: Cogent" -v 3 -u netops
snmpcli trap nms.example.net:162 --uptime 12345 --trap-oid 1.3.6.1.6.3.1.1.5.3 ifIndex.101=i:101
```

### `sshcli`, `nccli`, `rccli` & `gnmicli` — Device Management & Streaming Telemetry
```sh
sshcli run bng-syd01.example.net --platform asr9k -u ops --parse-table "show ipv4 interface brief"
nccli get-data pe1.example.net -u ops --datastore operational --with-origin --xpath '/interfaces'
nccli subscribe pe1.example.net -u ops --stream NETCONF --json | jq .
rccli subscribe https://pe1.example.net /streams/NETCONF --last-event-id 42 --json
rccli get https://pe1.example.net ietf-interfaces:interfaces --datastore operational --pretty
gnmicli subscribe pe1.example.net:57400 '/interfaces/interface/state/counters' --sample-ms 5000 --json
```

### `dnscli`, `bgpcli` & `bfdcli` — Routing, RPKI-RTR, S-BFD & Core Services
```sh
dnscli example.com HTTPS --dnssec                  # auto-reads /etc/resolv.conf
dnscli axfr @ns1.example.net example.com --tsig xfer-key:hmac-sha256:BASE64KEY
bgpcli rpki rpki.example.net:3323 --validate 203.0.113.0/24 65001
bgpcli bmp --listen 0.0.0.0:11019 --json | jq .
bfdcli sbfd 198.51.100.1 --remote-disc 1001 --auth meticulous-sha1 --key-id 1
bfdcli reflector --my-disc 1001 --port 7784
```

### `flowcli`, `sflowcli`, `syslogcli` & `nlcli` — Telemetry, Logging & Linux Kernel
```sh
flowcli listen --tcp --ipfix --template-ttl 1800 --json | jq .
sflowcli listen --port 6343 --show-mac --json | jq .
syslogcli listen --tcp --port 1514 --min-severity warning --sd-id origin --json
syslogcli send 192.0.2.10:514 "BGP session reset" --tcp --framing octet --strict --sd-origin 198.51.100.1
nlcli summary
nlcli route 1.1.1.1 --dscp 46 --proto udp --dport 33434 --json
```
