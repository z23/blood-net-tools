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
    rfcs: "RFC 1035 · 4034/5155 (DNSSEC) · 5936 (AXFR) · 6891 · 8945 (TSIG) · 9460 (SVCB/HTTPS)",
    desc: "dig-style DNS client with zero-config /etc/resolv.conf default resolver, IPv4/IPv6 PTR reversal, TCP AXFR/IXFR zone transfers, TSIG signing & response verification, DNSKEY key tags, HTTPS/SVCB/TLSA/SSHFP/NAPTR/EDNS0 decoding, and offline decode.",
    cmds: ["@server", "ptr", "axfr", "ixfr", "decode", "--tsig", "--dnssec", "--tcp", "--short"],
    build: "blood build dnscli.main -o target/dnscli",
  },
  {
    name: "bgpcli",
    path: "apps/bgpcli",
    lib: "net.bgp",
    cat: "routing",
    badge: "pure · TCP",
    badgeClass: "badge-pure",
    rfcs: "RFC 4271 · 4364 (VPN) · 7432 (EVPN) · 7606 · 7854 (BMP) · 7911 (Add-Path) · 8210 (RPKI-RTR) · 8955 (FlowSpec)",
    desc: "Live TCP BMP v3 route-monitoring collector (with stats/PeerDown/Termination decoding), RFC 4271 FSM passive BGP-4 speaker, RPKI-RTR cache client with instant ROV origin validation, and offline hex decoder for VPN/EVPN/FlowSpec/Add-Path/RTR.",
    cmds: ["bmp", "listen", "rpki", "decode", "--validate", "--add-path", "--rfc7606", "--rtr"],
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
    title: "Unified bnet CLI — one binary for all 15 protocols",
    code: `# List all 15 integrated tools or get subcommand help
bnet list
bnet help snmp

# Run any tool via short protocol name, alias, or shortcut (rpki / bmp / sbfd)
bnet rad coa 198.51.100.1:1700 --session-id 00001234 --preset asr9k-logoff --dry-run
bnet dhcp bulk-lq 192.0.2.50 --remote-id "bng-syd01" --json
bnet snmp sysinfo bng-syd01.isp.net -v 3 -u netops -l authPriv -a sha256 -x aes128
bnet rpki rpki.isp.net:3323 --validate 203.0.113.0/24 65001
bnet sbfd 198.51.100.1 --remote-disc 1001 --auth meticulous-sha1 --key-id 1
bnet nc get-data pe1.isp.net -u ops --datastore operational --with-origin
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
    title: "RPKI-RTR Validation, BMP v3, TSIG AXFR DNS & Seamless BFD",
    code: `# RPKI-RTR cache query with instant Route Origin Validation (exit 0=VALID, 2=INVALID)
bgpcli rpki rpki.isp.net:3323 --validate 203.0.113.0/24 65001
bgpcli bmp --listen 0.0.0.0:11019 --json | jq .

# Zero-config /etc/resolv.conf DNS & TSIG-authenticated TCP AXFR
dnscli example.com HTTPS --dnssec
dnscli axfr @ns1.isp.net example.com --tsig xfer-key:hmac-sha256:BASE64KEY

# RFC 7880 Seamless BFD probe (authenticated) & lab reflector
bfdcli sbfd 198.51.100.1 --remote-disc 1001 --auth meticulous-sha1 --key-id 1
bfdcli reflector --my-disc 1001 --port 7784`,
  },
  telemetry: {
    title: "IPFIX/TCP, Tunnel-Aware sFlow v5, TCP Syslog & Linux Policy FIB",
    code: `# IPFIX-over-TCP collector with exporter-scoped SipHash TemplateCache
flowcli listen --tcp --ipfix --template-ttl 1800 --json | jq .

# sFlow v5 collector decoding QinQ, MPLS stacks, VXLAN/GRE inner tuples & host counters
sflowcli listen --port 6343 --show-mac --json | jq .

# RFC 6587 Syslog-over-TCP sender & filtered collector
syslogcli listen --tcp --port 1514 --min-severity warning --sd-id origin --json
syslogcli send 192.0.2.10:514 "BGP session reset" --tcp --framing octet --strict --sd-origin 198.51.100.1

# Linux NETLINK_ROUTE summary & policy-aware FIB lookup
nlcli summary
nlcli route 1.1.1.1 --dscp 46 --proto udp --dport 33434 --json`,
  },
  build: {
    title: "Check, Lint, Test & Install bnet + All 15 Standalone Binaries",
    code: `git clone https://github.com/z23/blood-net-tools.git
cd blood-net-tools

# Verify everything (94 tests across unit + live UDP/TCP/HTTP2/PTY/Netlink loopbacks)
blood check
blood lint
blood test

# Build unified bnet + all 15 standalone executables & install into ~/.local/bin
mkdir -p target
for app in bnet radcli dhcpcli taccli snmpcli sshcli nccli rccli gnmicli dnscli bgpcli bfdcli flowcli sflowcli syslogcli nlcli; do
  blood build "\${app}.main" -o "target/\${app}"
done
install -m 0755 target/{bnet,radcli,dhcpcli,taccli,snmpcli,sshcli,nccli,rccli,gnmicli,dnscli,bgpcli,bfdcli,flowcli,sflowcli,syslogcli,nlcli} ~/.local/bin/`,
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
