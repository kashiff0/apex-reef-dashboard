/* ════════════════════════════════════════════════════════════
   Gizwits LAN discovery — UDP broadcast on port 12414.
   Node.js port of chrisc123/jebao_aqua-homeassistant (MIT).
   Devices answer cmd 0x04 with: [uid][mac][fw_version][product_key]
   (each a u16-length-prefixed field), then MCU attrs + cstrings.
════════════════════════════════════════════════════════════ */

const dgram = require('dgram');
const { DISCOVERY_REQUEST, parsePacket } = require('./protocol');

function parseVarlenField(data, offset) {
  if (offset + 2 > data.length) return [null, offset];
  const len = data.readUInt16BE(offset);
  offset += 2;
  if (offset + len > data.length) return [null, offset];
  return [data.subarray(offset, offset + len), offset + len];
}

function discover({ targetIp = '255.255.255.255', port = 12414, timeoutMs = 2500, retries = 3, retryDelayMs = 300 } = {}) {
  return new Promise((resolve) => {
    const sock = dgram.createSocket({ type: 'udp4', reuseAddr: true });
    const devices = {};   // keyed by ip

    const finish = () => {
      try { sock.close(); } catch (_) {}
      resolve(Object.values(devices));
    };

    sock.on('error', finish);
    sock.on('message', (msg, rinfo) => {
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
        if (info.productKey) devices[rinfo.address] = info;
      } catch (_) {}
    });

    sock.bind(0, () => {
      if (targetIp === '255.255.255.255') sock.setBroadcast(true);
      for (let i = 0; i < retries; i++) {
        setTimeout(() => {
          try { sock.send(DISCOVERY_REQUEST, port, targetIp); } catch (_) {}
        }, i * retryDelayMs);
      }
      setTimeout(finish, timeoutMs);
    });
  });
}

module.exports = { discover };
