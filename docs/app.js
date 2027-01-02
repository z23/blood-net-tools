const REPO = "https://github.com/z23/blood-net-tools/tree/main";

const TOOLS = [
  {
    name: "radcli",
    path: "apps/radcli",
    lib: "net.radius",
    cat: "aaa",
    badge: "pure · UDP/TCP",
    badgeClass: "badge-caps",
    rfcs: "RFC 2865 · 2866 · 2759 (MS-CHAPv2) · 3748 (EAP) · 5176 (CoA/PoD) · 6613 · 6929",
    desc: "RADIUS AAA (PAP, CHAP, MS-CHAPv2 + MPPE, EAP-MD5, MAC) and BNG CoA/Disconnect with Cisco ASR 9000 & 6WIND VSR presets, runtime FreeRADIUS --dict loader ($INCLUDE), Tunnel-Password decrypt, RFC 6929 extended/EVS attrs, and --tcp.",
    cmds: ["auth", "status", "acct", "coa", "disconnect", "dict", "--mschap2", "--eap-md5", "--dict", "--tcp"],
    build: "blood build radcli.main -o target/radcli",
  },
  {
    name: "dhcpcli",
    path: "apps/dhcpcli",
    lib: "net.dhcp",
    cat: "aaa",
    badge: "pure · UDP/TCP",
    badgeClass: "badge-caps",
    rfcs: "RFC 2131 · 3046 (Opt 82) · 3118 (Auth) · 4388 · 5007 · 5460 · 6926 · 8415",
    desc: "Relay-simulated DHCPv4 (discover, dora, renew/rebind/release/decline/inform, UDP lq, TCP RFC 6926 bulk-lq) with Option 82/43/125 & RFC 3118 Delayed Auth, plus DHCPv6 (solicit, sarr, lifecycle verbs, v6-lq, TCP RFC 5460 v6-bulk-lq, Relay-Forw).",
    cmds: ["dora", "sarr", "lq", "bulk-lq", "v6-lq", "v6-bulk-lq", "renew", "options", "--circuit-id", "--auth-key-id"],
    build: "blood build dhcpcli.main -o target/dhcpcli",
  },
  {
    name: "taccli",
    path: "apps/taccli",
    lib: "net.tacacs",
    cat: "aaa",
    badge: "pure · TCP",
    badgeClass: "badge-caps",
    rfcs: "RFC 8907 (TACACS+) · SINGLE_CONNECT · CHAP/MS-CHAPv2",
    desc: "TACACS+ authentication (ASCII, PAP, CHAP, MS-CHAPv1/v2), enable elevation, password change, shell & automatic --cmd AV-pair authorization with merged effective AV-pairs, accounting, and persistent SINGLE_CONNECT check.",
    cmds: ["authen", "author", "acct", "check", "enable", "chpass", "--single-connect", "--chap", "--mschap2"],
    build: "blood build taccli.main -o target/taccli",
  },
  {
    name: "sshcli",
    path: "apps/sshcli",
    lib: "net.cli",
    cat: "mgmt",
    badge: "pty · 9 NOSes",
    badgeClass: "badge-ffi",
    rfcs: "OpenSSH PTY · IOS / NX-OS / IOS-XR (ASR 9k) / 6WIND VSR / EOS / Junos / SR OS / RouterOS / VyOS",
    desc: "Multi-vendor network-device SSH/PTY automation runner with paging disable, enable mode, error-marker detection, --legacy-ssh for older gear, -J jump hosts, and whitespace table / KV output parsing.",
    cmds: ["run", "config", "interact", "profiles", "--platform", "--legacy-ssh", "--parse-table"],
    build: "blood build sshcli.main -o target/sshcli",
  },
  {
    name: "nccli",
    path: "apps/nccli",
    lib: "net.netconf",
    cat: "mgmt",
    badge: "pure · SSH",
    badgeClass: "badge-caps",
    rfcs: "RFC 6241 · 6242 (1.0/1.1) · 5277 (Notifications) · 6243 (with-defaults) · 8526 (NMDA)",
    desc: "NETCONF over SSH client: capabilities with NMDA & with-defaults summary, get/get-config, edit-config (--lock/--validate/--confirmed/--commit), NMDA get-data/edit-data, live RFC 5277 subscribe, copy/delete-config, kill-session, and cancel-commit.",
    cmds: ["caps", "get-data", "edit-data", "edit-config", "subscribe", "copy-config", "commit", "cancel-commit"],
    build: "blood build nccli.main -o target/nccli",
  },
  {
    name: "rccli",
    path: "apps/rccli",
    lib: "net.restconf",
    cat: "mgmt",
    badge: "awslc · HTTP/TLS",
    badgeClass: "badge-ffi",
    rfcs: "RFC 8040 (RESTCONF & SSE) · RFC 8072 (YANG Patch JSON/XML) · RFC 8527 (NMDA)",
    desc: "RESTCONF & YANG Patch CLI with RFC 1918 router access, NMDA --datastore targets, live SSE subscribe streaming (--last-event-id), head/options, ordered --insert/--point writes, JSON & XML parity, and Basic/Bearer auth.",
    cmds: ["discover", "get", "merge", "yang-patch", "subscribe", "head", "options", "rpc", "--datastore", "--xml"],
    build: "blood build rccli.main -o target/rccli",
  },
  {
    name: "gnmicli",
    path: "apps/gnmicli",
    lib: "net.gnmi",
    cat: "mgmt",
    badge: "awslc · HTTP/2 gRPC",
    badgeClass: "badge-ffi",
    rfcs: "OpenConfig gNMI v0.10.0 · Protobuf Wire Inspection",
    desc: "OpenConfig gNMI client over HTTP/2 gRPC with AWS-LC TLS: Capabilities, Get, Set (update/replace/delete), and Subscribe (stream/once/poll) over TLS or cleartext with Protobuf wire-hex preview.",
    cmds: ["caps", "get", "set", "subscribe", "--sample-ms", "--tls", "--cleartext", "--hex"],
    build: "blood build gnmicli.main -o target/gnmicli",
  },
  {
    name: "snmpcli",
    path: "apps/snmpcli",
    lib: "net.snmp",
    cat: "mgmt",
    badge: "pure · SNMPv1/v2c/v3",
    badgeClass: "badge-caps",
    rfcs: "RFC 1157 · 3414 (USM) · 3416 · 3826 (AES) · 7860 (SHA-2)",
    desc: "SNMPv1/v2c/v3 USM poller (noAuthNoPriv/authNoPriv/authPriv, MD5/SHA/AES + auto engine discovery), set, v1/v2c trap, v2c/v3 inform, generic table pivoting, one-liner sysinfo & ifaces, and merged MibRegistry + ISP vendor MIBs.",
    cmds: ["get", "walk", "bulk", "set", "trap", "inform", "table", "sysinfo", "ifaces", "mibs", "-v 3"],
    build: "blood build snmpcli.main -o target/snmpcli",
  },
  {
    name: "dnscli",
    path: "apps/dnscli",
    lib: "net.dns",
    cat: "routing",
    badge: "pure · UDP/TCP",
    badgeClass: "badge-caps",
    rfcs: "RFC 1035 · 4034/4035/5155 (DNSSEC Chain) · 5936 (AXFR) · 6891 · 8945 (TSIG) · 9460",
    desc: "dig-style DNS client with cryptographic DNSSEC chain-of-trust & NSEC/NSEC3 verification (--dnssec, --trust-anchor root|DS|DNSKEY reporting verified/bogus/unsigned/indeterminate), /etc/resolv.conf auto-resolver, PTR, TSIG AXFR/IXFR, and offline decode.",
    cmds: ["@server", "ptr", "axfr", "ixfr", "decode", "--dnssec", "--trust-anchor", "--tsig", "--tcp", "--short"],
    build: "blood build dnscli.main -o target/dnscli",
  },
  {
    name: "bgpcli",
    path: "apps/bgpcli",
    lib: "net.bgp + net.sockopt",
    cat: "routing",
    badge: "sockopt · TCP",
    badgeClass: "badge-ffi",
    rfcs: "RFC 2385 (TCP-MD5) · 4271 · 4364 · 5082 (GTSM) · 7432 · 7854 (BMP) · 7911 · 8210 (RPKI-RTR) · 8955",
    desc: "Live TCP BMP v3 collector & passive BGP-4 FSM speaker with pre-bind RFC 2385 TCP-MD5 (--md5-key/--peer CIDR), RFC 5082 GTSM (--gtsm/--gtsm-hops), DSCP, and VRF --bind-dev hardening, plus RPKI-RTR ROV validator and offline hex decoder.",
    cmds: ["bmp", "listen", "rpki", "decode", "--md5-key", "--peer", "--gtsm", "--dscp", "--bind-dev", "--validate"],
    build: "blood build bgpcli.main -o target/bgpcli",
  },
  {
    name: "bfdcli",
    path: "apps/bfdcli",
    lib: "net.bfd",
    cat: "routing",
    badge: "pure · UDP",
    badgeClass: "badge-caps",
    rfcs: "RFC 5880 · 5881 (Single-Hop/Echo) · 5883 (Multi-Hop) · 7880/7881 (S-BFD)",
    desc: "BFD control-plane UDP FSM probe (single-hop 3784 & multihop 4784), RFC 7880 Seamless BFD initiator & live reflector, MD5/SHA-1 authentication with replay protection, BFD Echo, and offline control/echo hex decoder.",
    cmds: ["probe", "sbfd", "reflector", "echo", "decode", "--multihop", "--auth", "--remote-disc"],
    build: "blood build bfdcli.main -o target/bfdcli",
  },
  {
    name: "whoiscli",
    path: "apps/whoiscli",
    lib: "net.whois",
    cat: "routing",
    badge: "awslc · Port 43/RDAP",
    badgeClass: "badge-ffi",
    rfcs: "RFC 3912 (Port 43 WHOIS) · RFC 7482/9083 (HTTPS RDAP) · SSRF-Safe Referral Chasing",
    desc: "Referral-chasing Port 43 WHOIS (IANA -> RIR/IRR with ReferralScope.PublicOnly SSRF guard by default and --allow-private-referrals opt-in) and RFC 9083 HTTPS RDAP client for ASNs, IPv4/IPv6 prefixes, domains, and IRR handles.",
    cmds: ["whois", "--rdap", "--rdap-url", "--server", "--allow-private-referrals", "--no-follow", "--raw"],
    build: "blood build whoiscli.main -o target/whoiscli",
  },
  {
    name: "ntpcli",
    path: "apps/ntpcli",
    lib: "net.ntp",
    cat: "routing",
    badge: "awslc · UDP/NTS-KE",
    badgeClass: "badge-ffi",
    rfcs: "RFC 5905 (NTPv4) · RFC 4330 (SNTP) · RFC 8915 (NTS-KE TLS 1.3 + AES-SIV)",
    desc: "NTPv4/v3 client reporting clock offset, RTT delay, dispersion, stratum, reference ID, leap indicator, and Kiss-o'-Death codes, plus RFC 8915 Network Time Security (--nts TLS 1.3 NTS-KE + AES-SIV authenticated NTP) and offline wire decode.",
    cmds: ["query", "decode", "--nts", "--ntske-only", "--version", "--port", "--hex", "--json"],
    build: "blood build ntpcli.main -o target/ntpcli",
  },
  {
    name: "pingcli",
    path: "apps/pingcli",
    lib: "net.icmp + net.wire",
    cat: "telemetry",
    badge: "ffi · Raw/DGRAM ICMP",
    badgeClass: "badge-ffi",
    rfcs: "RFC 792 · 4443 (ICMPv6) · 4884 (Multi-Part) · 4950 (MPLS Stack) · 5837 (Interface Info)",
    desc: "ICMPv4/ICMPv6 Echo prober and TTL hop-sweep traceroute (trace / --trace) decoding RFC 4884 multi-part extensions, RFC 4950 MPLS label stacks, and RFC 5837 incoming/next-hop interface info, MTU & sub-IP addresses, plus offline error decode.",
    cmds: ["echo", "trace", "decode", "--trace", "--max-hops", "--dscp", "--df", "--iface", "--size", "--hex"],
    build: "blood build pingcli.main -o target/pingcli",
  },
  {
    name: "twampcli",
    path: "apps/twampcli",
    lib: "net.twamp",
    cat: "telemetry",
    badge: "pure · UDP SLA",
    badgeClass: "badge-caps",
    rfcs: "RFC 8762 (STAMP) · RFC 8972 (STAMP TLVs & HMAC) · RFC 5357 (TWAMP-Light)",
    desc: "Active IP SLA prober and live UDP Session-Reflector for RFC 8762/8972 STAMP (unauthenticated & HMAC-SHA-256, NTP/PTP timestamps, Extra-Padding TLV) and RFC 5357 TWAMP-Light, computing RTT, forward/reverse one-way delay, RFC 3550 jitter & loss.",
    cmds: ["probe", "reflector", "decode", "--twamp-light", "--auth", "--pad", "--ptp", "--stateless"],
    build: "blood build twampcli.main -o target/twampcli",
  },
  {
    name: "pcapcli",
    path: "apps/pcapcli",
    lib: "net.pcap + net.l2 + net.wire",
    cat: "telemetry",
    badge: "ffi · AF_PACKET/BPF",
    badgeClass: "badge-ffi",
    rfcs: "libpcap (.pcap) · IETF pcapng (.pcapng) · 802.1Q/QinQ · ARP · IPv4/v6 · ICMP/NDP · TCP/UDP",
    desc: "Live AF_PACKET/BPF interface capture, .pcap/.pcapng file reader & lossless format converter (--write out.pcap|.pcapng), capture interface enumerator (ifaces), and offline L2/VLAN/ARP/IPv4/IPv6/ICMP/TCP/UDP wire-hex frame decoder.",
    cmds: ["capture", "read", "ifaces", "decode", "--iface", "--promisc", "--snaplen", "--write", "--format"],
    build: "blood build pcapcli.main -o target/pcapcli",
  },
  {
    name: "flowcli",
    path: "apps/flowcli",
    lib: "net.ipfix",
    cat: "telemetry",
    badge: "pure · UDP/TCP",
    badgeClass: "badge-pure",
    rfcs: "RFC 7011 (IPFIX v10) · RFC 3954 (NetFlow v9) · NetFlow v5",
    desc: "Live UDP & --tcp IPFIX / NetFlow v9 / NetFlow v5 collector with exporter-scoped SipHash TemplateCache (TTL expiry & RFC 7011 withdrawals), MAC/Text/NAT/VRF summaries, offline hex decoder, and built-in IANA IE catalog.",
    cmds: ["listen", "decode", "fields", "--tcp", "--ipfix", "--exporter", "--template-ttl"],
    build: "blood build flowcli.main -o target/flowcli",
  },
  {
    name: "sflowcli",
    path: "apps/sflowcli",
    lib: "net.sflow",
    cat: "telemetry",
    badge: "pure · UDP",
    badgeClass: "badge-pure",
    rfcs: "sFlow v5 · QinQ · MPLS · VXLAN/Geneve · GRE · BGP Gateway · Switch/Host Counters",
    desc: "Live UDP sFlow v5 collector & wire decoder with tunnel-aware L2/L3/L4 header summaries (QinQ, MPLS stacks, VXLAN/Geneve/GRE inner tuples, --show-mac), all 11 extended flow records (MPLS/NAT/TCP-Info/BGP), and all 8 interface/LAG/VLAN/host counter types.",
    cmds: ["listen", "decode", "--flows-only", "--counters-only", "--agent", "--show-mac", "--json"],
    build: "blood build sflowcli.main -o target/sflowcli",
  },
  {
    name: "syslogcli",
    path: "apps/syslogcli",
    lib: "net.syslog",
    cat: "telemetry",
    badge: "pure · UDP/TCP",
    badgeClass: "badge-caps",
    rfcs: "RFC 5424 (Strict/BOM/IANA SD) · RFC 3164 · RFC 6587 (TCP Octet/Newline)",
    desc: "Syslog sender, filtered live tailer, and line parser supporting UDP and RFC 6587 TCP (octet-counted & newline framing), strict RFC 5424 validation, UTF-8 BOM, IANA timeQuality/origin/meta SD builders, and structured filtering.",
    cmds: ["send", "listen", "decode", "--tcp", "--framing", "--strict", "--bom", "--sd-origin", "--min-severity"],
    build: "blood build syslogcli.main -o target/syslogcli",
  },
  {
    name: "nlcli",
    path: "apps/nlcli",
    lib: "net.netlink",
    cat: "telemetry",
    badge: "ffi · Linux Netlink",
    badgeClass: "badge-ffi",
    rfcs: "Linux NETLINK_ROUTE (RTM_GETLINK / GETADDR / GETROUTE / GETNEIGH)",
    desc: "Fast Linux kernel networking inspector with summary view, interface stats & VRF masters, addresses, route tables, policy-aware FIB lookups (--dscp, --dev, --proto, --dport, --mark), and ARP/NDP neighbors (with clean cross-platform mocks).",
    cmds: ["summary", "links", "addrs", "routes", "route", "neigh", "--stats", "--dscp", "--mark"],
    build: "blood build nlcli.main -o target/nlcli",
  },
];

const EXAMPLES = {
  bnet: {
    title: "Unified bnet CLI — one binary for all 20 protocols",
    code: `# List all 20 integrated tools or get subcommand help
bnet list
bnet help ping

# Run any tool via short protocol name, alias, or shortcut (rpki / bmp / sbfd / rdap / trace / stamp)
bnet whois AS13335 --rdap
bnet ping trace 1.1.1.1 --max-hops 16 --dscp 46
bnet ntp time.cloudflare.com
bnet twamp probe 198.51.100.10:862 -c 10 --pad 64 --json
bnet pcap read capture.pcap --write capture.pcapng
bnet dns example.com HTTPS --dnssec --trust-anchor root
bnet bgp listen --listen 0.0.0.0:179 --md5-env BGP_MD5_KEY --peer 198.51.100.2 --gtsm --dscp 48 --dry-run
bnet rad coa 198.51.100.1:1700 --session-id 00001234 --preset asr9k-logoff --dry-run
bnet nl route 1.1.1.1 --dscp 46 --proto udp --dport 33434 --json`,
  },
  aaa: {
    title: "AAA, BNG CoA, DHCPv4/v6 Bulk Leasequery & TACACS+ SINGLE_CONNECT",
    code: `# RADIUS MS-CHAPv2 with runtime FreeRADIUS vendor dictionary & BNG CoA
export RADIUS_SECRET='shared-secret'
radcli auth aaa.isp.net -u alice@isp.net --password-env RADIUS_PASS --mschap2 --dict /usr/share/freeradius/dictionary.juniper
radcli coa 198.51.100.1:1700 --session-id 00001234 --event-timestamp --preset asr9k-qos:100M_IN:500M_OUT --dry-run

# DHCPv4 relayed DORA (Option 82) & TCP RFC 6926 Bulk Leasequery
dhcpcli dora 192.0.2.50 --mac aabb.ccdd.eeff --giaddr 100.64.20.1 --circuit-id "olt01 1/1/01:100" --vrf RESIDENTIAL
dhcpcli bulk-lq 192.0.2.50 --remote-id "bng-syd01" --json

# TACACS+ persistent SINGLE_CONNECT authen + command author
export TACACS_SECRET='tacacs-key'
taccli check 192.0.2.49 -u ops --password-env OPS_PASS --chap --single-connect --cmd "show bgp summary"`,
  },
  mgmt: {
    title: "SNMPv3 USM, NETCONF NMDA/Subscribe, RESTCONF SSE, gNMI & SSH CLI",
    code: `# SNMPv3 authPriv with automatic engine discovery & generic MIB table pivoting
snmpcli sysinfo bng-syd01.isp.net -v 3 -u netops -l authPriv -a sha256 -x aes128
snmpcli table bng-syd01.isp.net bgpPeerEntry -v 3 -u netops

# NETCONF RFC 8526 NMDA operational query & RFC 5277 live notification stream
nccli get-data pe1.isp.net -u ops --datastore operational --with-origin --xpath '/interfaces'
nccli subscribe pe1.isp.net -u ops --stream NETCONF --json | jq .

# RESTCONF SSE subscription, gNMI streaming telemetry & multi-vendor SSH table parsing
rccli subscribe https://pe1.isp.net /streams/NETCONF --last-event-id 42 --json
gnmicli subscribe pe1.isp.net:57400 '/interfaces/interface/state/counters' --sample-ms 5000 --json
sshcli run bng-syd01.isp.net --platform asr9k -u ops --parse-table "show ipv4 interface brief"`,
  },
  routing: {
    title: "Hardened BGP/BMP, RPKI-RTR, Cryptographic DNSSEC, WHOIS/RDAP, NTP/NTS & S-BFD",
    code: `# Hardened passive BGP/BMP listener (pre-bind RFC 2385 TCP-MD5 + RFC 5082 GTSM + CS6 DSCP) & RPKI-RTR ROV
export BGP_MD5_KEY='peering-secret'
bgpcli listen --listen 0.0.0.0:179 --peer 198.51.100.2 --peer 203.0.113.0/24 --gtsm --gtsm-hops 2 --dscp 48 --bind-dev vrf-core
bgpcli rpki rpki.isp.net:3323 --validate 203.0.113.0/24 65001

# Cryptographic DNSSEC verification (IANA root KSK or explicit DS/DNSKEY trust anchor)
dnscli cloudflare.com A --dnssec --trust-anchor root --json

# Referral-chasing Port 43 WHOIS, RFC 9083 HTTPS RDAP, NTPv4 / NTS-KE & Seamless BFD
whoiscli AS13335
whoiscli 2001:db8::/32 --rdap --json
ntpcli query time.cloudflare.com --json
bfdcli sbfd 198.51.100.1 --remote-disc 1001 --auth meticulous-sha1 --key-id 1`,
  },
  telemetry: {
    title: "ICMP/MPLS Traceroute, STAMP/TWAMP SLA, PCAP/PCAPNG, IPFIX, sFlow, Syslog & Netlink",
    code: `# ICMP Echo & MPLS-aware traceroute (RFC 4884 / RFC 4950 label stacks & RFC 5837 interface info)
pingcli trace 198.51.100.1 --max-hops 20 --dscp 46 --json

# RFC 8762/8972 STAMP active SLA burst (RTT, forward/reverse OWD, RFC 3550 jitter & loss)
export STAMP_HMAC_KEY='sla-secret'
twampcli probe 198.51.100.10:862 -c 20 --interval-ms 50 --pad 64 --auth --json

# Live AF_PACKET/BPF capture, .pcap <-> .pcapng conversion, IPFIX, sFlow, Syslog & Linux Policy FIB
pcapcli capture --iface eth0 --count 100 --write /tmp/pe01.pcapng
pcapcli read /tmp/pe01.pcapng --json | jq .
flowcli listen --tcp --ipfix --template-ttl 1800 --json | jq .
sflowcli listen --port 6343 --show-mac --json | jq .
nlcli route 1.1.1.1 --dscp 46 --proto udp --dport 33434 --json`,
  },
  build: {
    title: "Check, Lint, Test & Install bnet + All 20 Standalone Binaries (or Docker)",
    code: `git clone https://github.com/z23/blood-net-tools.git
cd blood-net-tools

# Verify everything (check + 0-finding dead-code lint + unit & loopback integration suite)
blood check --frozen
blood lint --dead --frozen
blood test --frozen

# Build unified bnet + all 20 standalone executables & install into ~/.local/bin
mkdir -p target
for app in bnet radcli dhcpcli taccli snmpcli sshcli nccli rccli gnmicli dnscli bgpcli bfdcli whoiscli pingcli ntpcli twampcli pcapcli flowcli sflowcli syslogcli nlcli; do
  blood build --release --frozen "\${app}.main" -o "target/\${app}"
done
install -m 0755 target/{bnet,radcli,dhcpcli,taccli,snmpcli,sshcli,nccli,rccli,gnmicli,dnscli,bgpcli,bfdcli,whoiscli,pingcli,ntpcli,twampcli,pcapcli,flowcli,sflowcli,syslogcli,nlcli} ~/.local/bin/`,
  },
};

let activeCat = "all";
let searchQuery = "";

function escapeHtml(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderTools() {
  const grid = document.getElementById("tool-grid");
  const q = searchQuery.trim().toLowerCase();
  const visible = TOOLS.filter((t) => {
    if (activeCat !== "all" && t.cat !== activeCat) return false;
    if (!q) return true;
    const hay = `${t.name} ${t.lib} ${t.path} ${t.rfcs} ${t.desc} ${t.cmds.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });

  if (visible.length === 0) {
    grid.innerHTML = `<div class="empty-state">No tools matching "${escapeHtml(searchQuery)}".</div>`;
    return;
  }

  grid.innerHTML = visible
    .map((t, idx) => {
      const codeId = `tool-cmd-${idx}`;
      const cmds = t.cmds.map((c) => `<span class="api-tag">${escapeHtml(c)}</span>`).join("");
      return `
        <article class="pkg-card">
          <div>
            <div class="pkg-head">
              <div class="pkg-name"><a href="${REPO}/${t.path}">${escapeHtml(t.name)}</a></div>
              <span class="badge ${t.badgeClass}">${escapeHtml(t.badge)}</span>
            </div>
            <div class="pkg-rfcs">${escapeHtml(t.lib)} &middot; ${escapeHtml(t.rfcs)}</div>
            <p class="pkg-desc">${escapeHtml(t.desc)}</p>
            <div class="pkg-apis">${cmds}</div>
          </div>
          <div class="pkg-install">
            <code id="${codeId}">${escapeHtml(t.build)}</code>
            <button class="copy-btn" type="button" data-copy-target="${codeId}">Copy</button>
          </div>
        </article>`;
    })
    .join("");
}

function renderExample(key) {
  const ex = EXAMPLES[key] || EXAMPLES.aaa;
  document.getElementById("example-title").textContent = ex.title;
  document.getElementById("example-code").textContent = ex.code;
}

document.addEventListener("click", (ev) => {
  const copyBtn = ev.target.closest("button.copy-btn");
  if (copyBtn) {
    const id = copyBtn.getAttribute("data-copy-target");
    const el = document.getElementById(id);
    if (!el) return;
    navigator.clipboard.writeText(el.textContent).then(() => {
      const prev = copyBtn.textContent;
      copyBtn.textContent = "Copied";
      copyBtn.classList.add("copied");
      setTimeout(() => {
        copyBtn.textContent = prev;
        copyBtn.classList.remove("copied");
      }, 1400);
    });
    return;
  }

  const filterBtn = ev.target.closest("button.filter-btn");
  if (filterBtn) {
    activeCat = filterBtn.getAttribute("data-cat");
    document.querySelectorAll("button.filter-btn").forEach((b) => b.classList.toggle("active", b === filterBtn));
    renderTools();
    return;
  }

  const tabBtn = ev.target.closest("button.tab-btn");
  if (tabBtn) {
    const key = tabBtn.getAttribute("data-example");
    document.querySelectorAll("button.tab-btn").forEach((b) => b.classList.toggle("active", b === tabBtn));
    renderExample(key);
  }
});

document.getElementById("tool-search").addEventListener("input", (ev) => {
  searchQuery = ev.target.value;
  renderTools();
});

renderTools();
renderExample("bnet");
