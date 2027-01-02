# blood-net-tools

ISP & network operations CLI suite (`v0.6.0`) built in [Blood](https://github.com/anomalyco/blood) (`v0.0.30`) on top of [`z23/blood-net@v0.9.5`](https://github.com/z23/blood-net) ([docs](https://net-tools.bloodpkgs.org/) &middot; [libraries](https://net.bloodpkgs.org/)).

Designed for network engineers who want crisp one-liners for day-to-day triage alongside deep wire-level visibility (`--dry-run`, `--hex`, `--json`, raw protocol overrides, env-var secrets, built-in reference catalogs, and script-friendly exit codes).

## Unified CLI (`bnet`) + 20 Standalone Binaries (`*cli`)

Use **`bnet`** (`apps/bnet`) as a single multi-protocol command (`bnet whois ...`, `bnet ping ...`, `bnet ntp ...`, `bnet twamp ...`, `bnet pcap ...`, `bnet rad ...`, `bnet rpki ...`, `bnet nl ...`) **or** install any of the 20 standalone `*cli` executables individually — both share the exact same implementation with zero duplication.

```sh
bnet list
bnet whois AS13335 --rdap
bnet ping trace 1.1.1.1 --max-hops 16 --dscp 46
bnet ntp time.cloudflare.com
bnet twamp probe 198.51.100.10:862 -c 10 --pad 64
bnet pcap read capture.pcap --write capture.pcapng
bnet dns cloudflare.com A --dnssec --trust-anchor root
bnet bgp listen --listen 0.0.0.0:179 --md5-env BGP_MD5_KEY --peer 198.51.100.2 --gtsm --dscp 48 --dry-run
bnet rad coa 198.51.100.1:1700 --session-id 00001234 --preset asr9k-logoff --dry-run
bnet nl route 1.1.1.1 --dscp 46 --proto udp --dport 33434
```

### Tools (20 Protocol Subcommands / Standalone CLIs)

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

### Routing, Numbering, Time & Core Services
| Binary | Path | Built on | What it does |
| --- | --- | --- | --- |
| **`dnscli`** | `apps/dnscli` | `net.dns` | `dig`-style DNS client with cryptographic DNSSEC chain-of-trust & NSEC/NSEC3 verification (`--dnssec`, `--trust-anchor root\|<DS>\|<DNSKEY>` reporting `verified`/`bogus`/`unsigned`/`indeterminate`), `/etc/resolv.conf` auto-resolver, `ptr`, TSIG `axfr`/`ixfr`, SVCB/HTTPS/TLSA/SSHFP/NAPTR/EDNS0 decoding, and offline `decode` |
| **`bgpcli`** | `apps/bgpcli` | `net.bgp`, `net.sockopt` | Live TCP BMP v3 (`bmp`) collector & RFC 4271 passive BGP-4 (`listen`) speaker with pre-bind RFC 2385 `TCP_MD5SIG`/`TCP_MD5SIG_EXT` (`--md5-key`/`--md5-env`/`--peer`), RFC 5082 GTSM (`--gtsm`/`--gtsm-hops`), `--dscp`, and VRF `--bind-dev`, plus RPKI-RTR ROV validator (`rpki`) and offline `decode` |
| **`bfdcli`** | `apps/bfdcli` | `net.bfd` | RFC 5880/5881/5883 BFD `probe`, RFC 7880 Seamless BFD `sbfd` initiator & live `reflector`, MD5/SHA-1 authentication with replay protection, BFD `echo`, and offline packet `decode` |
| **`whoiscli`** | `apps/whoiscli` | `net.whois` | Referral-chasing RFC 3912 Port 43 WHOIS (`ReferralScope.PublicOnly` SSRF protection by default, `--allow-private-referrals` opt-in, `--server`) & RFC 9083 HTTPS RDAP (`--rdap`, `--rdap-url`) for ASNs, IPv4/IPv6 addresses/prefixes, domains, and IRR handles |
| **`ntpcli`** | `apps/ntpcli` | `net.ntp` | RFC 5905 NTPv4 / SNTPv3 `query` (stratum, ref-id, clock offset, RTT delay, dispersion, leap indicator, Kiss-o'-Death codes), RFC 8915 `--nts` TLS 1.3 NTS-KE + AES-SIV authenticated NTP, and offline wire `decode` |

### Active Probing, Packet Capture, Flow Telemetry & Linux Kernel Networking
| Binary | Path | Built on | What it does |
| --- | --- | --- | --- |
| **`pingcli`** | `apps/pingcli` | `net.icmp`, `net.wire` | ICMPv4/ICMPv6 `echo` prober and TTL hop-sweep traceroute (`trace` / `--trace`) decoding RFC 4884 multi-part extensions, RFC 4950 MPLS label stacks, and RFC 5837 incoming/next-hop interface roles, ifIndex, IP, name & MTU, plus offline ICMP error `decode` |
| **`twampcli`** | `apps/twampcli` | `net.twamp` | RFC 8762/8972 STAMP (unauthenticated & HMAC-SHA-256, NTP/PTP timestamps, Extra-Padding TLV) and RFC 5357 `--twamp-light` active SLA `probe` (RTT, forward/reverse one-way delay, RFC 3550 jitter & packet loss), live UDP `reflector`, and offline `decode` |
| **`pcapcli`** | `apps/pcapcli` | `net.pcap`, `net.l2`, `net.wire` | Live AF_PACKET/BPF `capture` (`--iface`, `--promisc`, `--snaplen`, `--write`), `.pcap`/`.pcapng` file `read` & lossless format conversion (`--write out.pcap\|.pcapng`), capture `ifaces` listing, and L2/802.1Q/QinQ/ARP/IPv4/IPv6/ICMP/NDP/TCP/UDP frame `decode` |
| **`flowcli`** | `apps/flowcli` | `net.ipfix` | Live UDP & `--tcp` IPFIX (RFC 7011), NetFlow v9 & NetFlow v5 collector (`listen`) with exporter-scoped SipHash `TemplateCache` (TTL expiry & withdrawals), `Mac`/`Text`/NAT/VRF summaries, offline `decode`, and IANA IE catalog (`fields`) |
| **`sflowcli`** | `apps/sflowcli` | `net.sflow` | Live UDP sFlow v5 collector (`listen`) & `decode` with tunnel-aware header decoding (QinQ, MPLS stacks, VXLAN/Geneve, GRE, inner tuples, `--show-mac`), all extended flow records (MPLS/NAT/TCP-Info/BGP), and switch/LAG/VLAN/host counter samples |
| **`syslogcli`** | `apps/syslogcli` | `net.syslog` | RFC 5424 & RFC 3164 Syslog `send` & filtered live `listen` over UDP or RFC 6587 `--tcp` (`octet`/`newline` framing), `--strict`/`--bom`, IANA `timeQuality`/`origin`/`meta` SD builders, `Filter`, and offline `decode` |
| **`nlcli`** | `apps/nlcli` | `net.netlink` | Linux `NETLINK_ROUTE` kernel inspector (`summary`, `links --stats`, `addrs`, `routes`, policy-aware FIB `route <dst>` with `--dscp`/`--dev`/`--proto`/`--dport`/`--mark`, and `neigh`) |

## Consistent Conventions Across All Tools

- **Secrets from env vars by default:** `RADIUS_SECRET`, `TACACS_SECRET`, `BGP_MD5_KEY`, `STAMP_HMAC_KEY`, `SNMP_COMMUNITY`, `SNMP_AUTH_PASS`, `SNMP_PRIV_PASS`, `SSH_PASSWORD`, `SSH_ENABLE_SECRET`, `RESTCONF_PASSWORD`, `RESTCONF_TOKEN`, `GNMI_PASSWORD`, `DNS_TSIG_KEY`, `BFD_AUTH_SECRET`, `DHCP_AUTH_SECRET` (or `--*-env <VAR>`), avoiding shell-history leaks.
- **Safe previewing:** Active/mutating tools support `--dry-run` (build/encode/sign and inspect the exact frame, socket hardening plan, or command without touching live gear).
- **Wire-level inspection:** `--hex` prints raw wire bytes and `--json` emits clean JSON / NDJSON for `jq` pipelines.
- **Built-in reference catalogs:** `radcli dict [--dict <file>]`, `dhcpcli options`, `snmpcli mibs`, `sshcli profiles`, `flowcli fields` (all accept an optional substring filter).
- **Zero `std.Unsafe` & strict lint:** Every app passes `blood check --frozen`, `blood lint --dead --frozen` (`ok: 0 lint findings`), and `blood test --frozen` (103/103 tests) across Linux and macOS, with zero custom `.c` files in `blood-net-tools`.

## Building, Installing & Docker

```sh
# Check, lint (including dead-code check), and test all 21 apps (bnet + 20 standalone CLIs)
blood check --frozen
blood lint --dead --frozen
blood test --frozen

# Build the unified `bnet` binary (all 20 protocols in one executable)
mkdir -p target
blood build --release --frozen bnet.main -o target/bnet

# Build all 20 standalone native binaries as well
for app in radcli dhcpcli taccli snmpcli sshcli nccli rccli gnmicli dnscli bgpcli bfdcli whoiscli pingcli ntpcli twampcli pcapcli flowcli sflowcli syslogcli nlcli; do
  blood build --release --frozen "${app}.main" -o "target/${app}"
done

# Optional: install onto $PATH
install -m 0755 target/{bnet,radcli,dhcpcli,taccli,snmpcli,sshcli,nccli,rccli,gnmicli,dnscli,bgpcli,bfdcli,whoiscli,pingcli,ntpcli,twampcli,pcapcli,flowcli,sflowcli,syslogcli,nlcli} ~/.local/bin/
```

### Container Image (`Dockerfile`)
```sh
docker build -t blood-net-tools:v0.6.0 .
docker run --rm blood-net-tools:v0.6.0 list
docker run --rm --cap-add=NET_RAW --cap-add=NET_ADMIN blood-net-tools:v0.6.0 ping trace 1.1.1.1
```

## Quick Examples

### `whoiscli`, `pingcli`, `ntpcli`, `twampcli` & `pcapcli` — Numbering, MPLS Trace, Time, SLA & Capture
```sh
whoiscli AS13335
whoiscli 2001:db8::/32 --rdap --json
pingcli trace 198.51.100.1 --max-hops 20 --dscp 46 --json
ntpcli query time.cloudflare.com --json
ntpcli query time.cloudflare.com --nts --ntske-only
STAMP_HMAC_KEY='sla-secret' twampcli probe 198.51.100.10:862 -c 20 --pad 64 --auth --json
pcapcli capture --iface eth0 --count 100 --write /tmp/pe01.pcapng
pcapcli read /tmp/pe01.pcapng --write /tmp/pe01.pcap
```

### `dnscli`, `bgpcli` & `bfdcli` — Cryptographic DNSSEC, Hardened BGP/BMP, RPKI-RTR & S-BFD
```sh
dnscli cloudflare.com A --dnssec --trust-anchor root
dnscli axfr @ns1.example.net example.com --tsig xfer-key:hmac-sha256:BASE64KEY
BGP_MD5_KEY='peer-key' bgpcli listen --listen 0.0.0.0:179 --peer 198.51.100.2 --peer 203.0.113.0/24 --gtsm --gtsm-hops 2 --dscp 48 --bind-dev vrf-core
bgpcli bmp --listen '[::]:11019' --gtsm --json | jq .
bgpcli rpki rpki.example.net:3323 --validate 203.0.113.0/24 65001
bfdcli sbfd 198.51.100.1 --remote-disc 1001 --auth meticulous-sha1 --key-id 1
```

### `radcli`, `dhcpcli` & `taccli` — RADIUS AAA/CoA, DHCPv4/v6 Leasequery & TACACS+
```sh
export RADIUS_SECRET='shared-secret'
radcli auth aaa.example.net -u alice@isp.net --password-env RADIUS_PASSWORD --mschap2 --dict /usr/share/freeradius/dictionary.juniper
radcli coa 198.51.100.1:1700 --session-id 00001234 --event-timestamp --preset asr9k-qos:100M_IN:500M_OUT --dry-run
dhcpcli dora 192.0.2.50 --mac aabb.ccdd.eeff --giaddr 100.64.20.1 --circuit-id "olt01 eth 1/1/01:100" --vrf RESIDENTIAL
dhcpcli bulk-lq 192.0.2.50 --remote-id "bng-syd01" --json
TACACS_SECRET='shared-tacacs-key' taccli check 192.0.2.49 -u ops --password-env OPS_PASS --chap --single-connect --cmd "show bgp summary"
```

### `snmpcli`, `sshcli`, `nccli`, `rccli` & `gnmicli` — Device Management & Streaming Telemetry
```sh
snmpcli sysinfo bng-syd01.example.net -v 3 -u netops -l authPriv -a sha256 -x aes128
snmpcli table bng-syd01.example.net bgpPeerEntry -v 3 -u netops
sshcli run bng-syd01.example.net --platform asr9k -u ops --parse-table "show ipv4 interface brief"
nccli get-data pe1.example.net -u ops --datastore operational --with-origin --xpath '/interfaces'
rccli subscribe https://pe1.example.net /streams/NETCONF --last-event-id 42 --json
gnmicli subscribe pe1.example.net:57400 '/interfaces/interface/state/counters' --sample-ms 5000 --json
```

### `flowcli`, `sflowcli`, `syslogcli` & `nlcli` — Telemetry, Logging & Linux Kernel
```sh
flowcli listen --tcp --ipfix --template-ttl 1800 --json | jq .
sflowcli listen --port 6343 --show-mac --json | jq .
syslogcli send 192.0.2.10:514 "BGP session reset" --tcp --framing octet --strict --sd-origin 198.51.100.1
nlcli summary
nlcli route 1.1.1.1 --dscp 46 --proto udp --dport 33434 --json
```
