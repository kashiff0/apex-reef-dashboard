/* ════════════════════════════════════════════════════════════
   Gizwits LAN discovery — UDP broadcast on port 12414.
   Node.js port of chrisc123/jebao_aqua-homeassistant (MIT).
   Devices answer cmd 0x04 with: [uid][mac][fw_version][product_key]
   (each a u16-length-prefixed field), then MCU attrs + cstrings.

   A plain 255.255.255.255 broadcast misses devices on a lot of home
   networks: consumer APs with client isolation or "IGMP/broadcast
   optimisation" drop the limited broadcast, and some Gizwits firmware
   answers to port 12414 rather than to our ephemeral source port. So
   we probe on several fronts at once:
     · the limited broadcast 255.255.255.255
     · the directed broadcast of every IPv4 interface (e.g. 192.168.1.255)
     · optionally a unicast sweep of each /24 (254 packets, cheap for UDP)
   and we listen on both an ephemeral socket and (best effort) on 12414.
════════════════════════════════════════════════════════════ */

const dgram = require('dgram');
const os = require('os');
const { DISCOVERY_REQUEST, parsePacket } = require('./protocol');

function parseVarlenField(data, offset) {
  if (offset + 2 > data.length) return [null, offset];
  const len = data.readUInt16BE(offset);
  offset += 2;
  if (offset + len > data.length) return [null, offset];
  return [data.subarray(offset, offset + len), offset + len];
}

const ipToInt = ip => ip.split('.').reduce((n, o) => (n << 8 >>> 0) + (+o), 0) >>> 0;
const intToIp = n => [n >>> 24, (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff].join('.');

// Every usable IPv4 interface, with its directed-broadcast address.
function localNetworks() {
  const nets = [];
  for (const [iface, addrs] of Object.entries(os.networkInterfaces())) {
    for (const a of addrs || []) {
      const family = a.family === 'IPv4' || a.family === 4;
      if (!family || a.internal || !a.netmask) continue;
      const addr = ipToInt(a.address);
      const mask = ipToInt(a.netmask);
      nets.push({
        iface,
        address: a.address,
        netmask: a.netmask,
        network: (addr & mask) >>> 0,
        broadcast: intToIp(((addr & mask) | (~mask >>> 0)) >>> 0),
        hostBits: 32 - a.netmask.split('.').reduce((n, o) => n + ((+o).toString(2).match(/1/g) || []).length, 0),
      });
    }
  }
  return nets;
}

// Unicast host list for a subnet, skipping network/broadcast and ourselves.
function subnetHosts(net) {
  const total = 1 << net.hostBits;
  const hosts = [];
  for (let i = 1; i < total - 1; i++) {
    const ip = intToIp((net.network + i) >>> 0);
    if (ip !== net.address) hosts.push(ip);
  }
  return hosts;
}

/* Build the list of addresses to probe.
   sweep: unicast every host of each subnet no larger than /24. Bigger
   subnets are skipped — 4096+ packets is a different kind of tool. */
function probeTargets({ sweep = true, maxSweepHostBits = 8 } = {}) {
  const broadcasts = ['255.255.255.255'];
  const unicasts = [];
  for (const net of localNetworks()) {
    if (!broadcasts.includes(net.broadcast)) broadcasts.push(net.broadcast);
    if (sweep && net.hostBits > 0 && net.hostBits <= maxSweepHostBits)
      for (const ip of subnetHosts(net)) if (!unicasts.includes(ip)) unicasts.push(ip);
  }
  return { broadcasts, unicasts };
}

/* discover(opts) → Promise<device[]>
   targetIp: probe exactly this address instead of scanning (used by
             "Add by IP" so a device on another VLAN can still be added). */
function discover({
  targetIp = null,
  port = 12414,
  timeoutMs = 4000,
  retries = 3,
  retryDelayMs = 400,
  sweep = true,
  onReply = null,
  onSend = null,
} = {}) {
  return new Promise((resolve) => {
    const devices = new Map();   // key: uid|mac|ip → info
    const sockets = [];
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      for (const s of sockets) { try { s.close(); } catch (_) {} }
      resolve([...devices.values()]);
    };

    const handleMessage = (msg, rinfo) => {
      if (onReply) { try { onReply(msg, rinfo); } catch (_) {} }
      try {
        const { cmd, payload } = parsePacket(msg);
        if (cmd !== 0x04) return;
        let offset = 0;
        const info = { ip: rinfo.address };
        let field;
        [field, offset] = parseVarlenField(payload, offset);
        if (field) {
          info.uid = field.toString('hex');
          const ascii = field.toString('ascii');
          if (/^[\x20-\x7e]+$/.test(ascii)) info.uidAscii = ascii;
        }
        [field, offset] = parseVarlenField(payload, offset);
        if (field) info.mac = field.toString('hex').match(/.{2}/g).join(':');
        [field, offset] = parseVarlenField(payload, offset);
        if (field) info.firmware = field.toString('ascii');
        [field, offset] = parseVarlenField(payload, offset);
        if (field) info.productKey = field.toString('ascii');
        if (!info.productKey) return;
        // Broadcast + sweep both reach the same device: key on identity so
        // it lands in the list once.
        devices.set(info.uidAscii || info.uid || info.mac || info.ip, info);
      } catch (_) { /* not a Gizwits discovery reply */ }
    };

    // Secondary listener: some firmware answers to 12414 instead of to our
    // source port. Best effort — if the port is taken we just skip it.
    const listener = dgram.createSocket({ type: 'udp4', reuseAddr: true });
    listener.on('error', () => { try { listener.close(); } catch (_) {} });
    listener.on('message', handleMessage);
    try {
      listener.bind(port, () => { try { listener.setBroadcast(true); } catch (_) {} });
      sockets.push(listener);
    } catch (_) {}

    const sock = dgram.createSocket({ type: 'udp4', reuseAddr: true });
    sockets.push(sock);
    sock.on('error', finish);
    sock.on('message', handleMessage);

    sock.bind(0, () => {
      try { sock.setBroadcast(true); } catch (_) {}

      const { broadcasts, unicasts } = targetIp
        ? { broadcasts: [], unicasts: [targetIp] }
        : probeTargets({ sweep });
      if (onSend) { try { onSend({ broadcasts, unicasts }); } catch (_) {} }

      const send = (ip) => {
        if (done) return;
        try { sock.send(DISCOVERY_REQUEST, port, ip); } catch (_) {}
      };

      for (let i = 0; i < retries; i++) {
        setTimeout(() => broadcasts.forEach(send), i * retryDelayMs);
      }
      // Pace the unicast sweep so we don't hand the kernel 254 datagrams at
      // once (ENOBUFS on small routers) — ~40 per 50 ms tick.
      if (unicasts.length) {
        const CHUNK = 40, TICK = 50;
        for (let i = 0; i < unicasts.length; i += CHUNK) {
          const slice = unicasts.slice(i, i + CHUNK);
          setTimeout(() => slice.forEach(send), (i / CHUNK) * TICK);
        }
      }

      const sweepMs = unicasts.length ? Math.ceil(unicasts.length / 40) * 50 : 0;
      setTimeout(finish, timeoutMs + sweepMs);
    });
  });
}

// Ask one specific address whether it's a Jebao device.
async function probe(ip, { port = 12414, timeoutMs = 2500, retries = 4, retryDelayMs = 250 } = {}) {
  const found = await discover({ targetIp: ip, port, timeoutMs, retries, retryDelayMs, sweep: false });
  return found.find(d => d.ip === ip) || found[0] || null;
}

module.exports = { discover, probe, localNetworks, probeTargets };
