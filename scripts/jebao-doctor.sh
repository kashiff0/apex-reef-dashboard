#!/bin/bash
# ═══════════════════════════════════════════════════════════════
#  jebao-doctor.sh — find every Jebao device on the LAN and show
#  exactly how each one responds. Self-contained: needs only bash
#  and node, so it works whether or not the dashboard is updated.
#
#  Run inside container 104:   bash jebao-doctor.sh
# ═══════════════════════════════════════════════════════════════
set -u

echo "═══ 1. Environment ═══"
echo "host:  $(hostname)"
echo "node:  $(node --version 2>/dev/null || echo 'NOT INSTALLED')"
IFACE_LINE=$(ip -4 addr show scope global | grep -m1 inet)
echo "iface: ${IFACE_LINE# }"
MYIP=$(echo "$IFACE_LINE" | awk '{print $2}' | cut -d/ -f1)
SUBNET=$(echo "$MYIP" | cut -d. -f1-3)
echo "subnet: ${SUBNET}.0/24"
if systemctl is-active --quiet apex-dashboard 2>/dev/null; then
  echo "dashboard: active"
else
  echo "dashboard: NOT active"
fi
echo

echo "═══ 2. TCP sweep for Jebao control port 12416 ═══"
echo "(this finds devices even if they ignore UDP broadcast)"
FOUND_IPS=""
TMPHITS=$(mktemp)
for i in $(seq 1 254); do
  ( timeout 0.4 bash -c "exec 3<>/dev/tcp/${SUBNET}.${i}/12416" 2>/dev/null \
      && echo "${SUBNET}.${i}" >> "$TMPHITS" ) &
  while [ "$(jobs -rp | wc -l)" -ge 64 ]; do wait -n 2>/dev/null || break; done
done
wait 2>/dev/null
if [ -s "$TMPHITS" ]; then
  FOUND_IPS=$(sort -t. -k4 -n "$TMPHITS" | tr '\n' ' ')
  echo "port 12416 open on: $FOUND_IPS"
else
  echo "no devices found listening on 12416"
fi
rm -f "$TMPHITS"
echo

echo "═══ 3. UDP discovery — broadcast + direct probe of each hit ═══"
JEBAO_TARGETS="$FOUND_IPS" JEBAO_SUBNET="$SUBNET" node - <<'NODE_EOF'
const dgram = require('dgram');
const PREFIX = Buffer.from([0,0,0,3]);
const PROBE  = Buffer.from([0,0,0,3,3,0,0,3]);

function parse(data) {
  if (!data.subarray(0,4).equals(PREFIX)) throw new Error('bad prefix');
  let i = 4, len = 0, shift = 0;
  while (true) { const b = data[i++]; len |= (b & 0x7f) << shift; shift += 7; if (!(b & 0x80)) break; }
  const flag = data[i++];
  const cmd  = data.readUInt16BE(i); i += 2;
  return { cmd, payload: data.subarray(i) };
}
function field(d, o) {
  if (o + 2 > d.length) return [null, o];
  const n = d.readUInt16BE(o); o += 2;
  if (o + n > d.length) return [null, o];
  return [d.subarray(o, o + n), o + n];
}

const subnet  = process.env.JEBAO_SUBNET;
const direct  = (process.env.JEBAO_TARGETS || '').trim().split(/\s+/).filter(Boolean);
const targets = ['255.255.255.255', `${subnet}.255`, ...direct];
const seen = {};
const sock = dgram.createSocket({ type: 'udp4', reuseAddr: true });

sock.on('message', (msg, r) => {
  const hex = msg.subarray(0, 40).toString('hex');
  try {
    const { cmd, payload } = parse(msg);
    if (cmd !== 0x04) { console.log(`  ${r.address}  cmd=0x${cmd.toString(16)} (not a discovery reply)  ${hex}`); return; }
    let o = 0, f;
    const info = {};
    [f, o] = field(payload, o); if (f) info.uid = f.toString('ascii').replace(/[^\x20-\x7e]/g, '');
    [f, o] = field(payload, o); if (f) info.mac = f.toString('hex').match(/.{2}/g).join(':');
    [f, o] = field(payload, o); if (f) info.fw  = f.toString('ascii');
    [f, o] = field(payload, o); if (f) info.pk  = f.toString('ascii');
    if (info.pk) {
      if (!seen[r.address]) console.log(`  ✓ ${r.address}  pk=${info.pk}  fw=${info.fw || '?'}  mac=${info.mac || '?'}`);
      seen[r.address] = info;
    } else {
      console.log(`  ? ${r.address}  replied (${msg.length}B) but no product key parsed: ${hex}`);
    }
  } catch (e) {
    console.log(`  ! ${r.address}  unparseable (${msg.length}B): ${hex}  [${e.message}]`);
  }
});

sock.bind(0, () => {
  try { sock.setBroadcast(true); } catch (_) {}
  console.log(`probing: ${targets.join(', ')}`);
  let round = 0;
  const iv = setInterval(() => {
    round++;
    for (const t of targets) { try { sock.send(PROBE, 12414, t); } catch (_) {} }
    if (round >= 6) {
      clearInterval(iv);
      setTimeout(() => {
        const ips = Object.keys(seen);
        console.log(`\n  → ${ips.length} device(s) answered discovery`);
        const missing = direct.filter(ip => !seen[ip]);
        if (missing.length) {
          console.log(`  → ${missing.length} device(s) have port 12416 open but NEVER answered UDP: ${missing.join(', ')}`);
          console.log('    (these are real Jebao devices — add them with "Add by IP")');
        }
        for (const [ip, i] of Object.entries(seen)) console.log(`    ${ip}  ${i.pk}`);
        sock.close();
      }, 1500);
    }
  }, 500);
});
NODE_EOF
echo
echo "═══ 4. Dashboard's own view ═══"
curl -s --max-time 5 http://localhost:3000/api/jebao/devices 2>/dev/null \
  | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{try{const j=JSON.parse(d);if(!j.length)return console.log('no devices configured');j.forEach(x=>console.log(\`  \${x.name}  \${x.ip}  connected=\${x.connected}  \${x.lastError||''}\`))}catch(e){console.log('(could not read — is the dashboard running?)')}})" 2>/dev/null || echo "(dashboard not reachable on :3000)"
echo
echo "═══ Done — send this whole output back ═══"
