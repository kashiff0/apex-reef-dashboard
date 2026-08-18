/* ════════════════════════════════════════════════════════════
   Gizwits LAN protocol — packet framing + bit packing.
   Node.js port of chrisc123/jebao_aqua-homeassistant (MIT).
   Packet: [00 00 00 03][varlen len][flag 00][cmd 2B BE][payload]
════════════════════════════════════════════════════════════ */

const PREFIX = Buffer.from([0x00, 0x00, 0x00, 0x03]);

// Discovery is a fixed 8-byte packet, not the standard framing above.
const DISCOVERY_REQUEST = Buffer.from([0x00, 0x00, 0x00, 0x03, 0x03, 0x00, 0x00, 0x03]);

function encodeVarlen(n) {
  if (n < 128) return Buffer.from([n]);
  const out = [];
  while (true) {
    const b7 = n & 0x7f;
    n >>= 7;
    if (n > 0) out.push(0x80 | b7);
    else { out.push(b7); break; }
  }
  return Buffer.from(out);
}

function buildPacket(cmd, payload = Buffer.alloc(0)) {
  const cmdBuf = Buffer.alloc(2);
  cmdBuf.writeUInt16BE(cmd);
  const bodyLen = 1 + 2 + payload.length; // flag + cmd + payload
  return Buffer.concat([PREFIX, encodeVarlen(bodyLen), Buffer.from([0x00]), cmdBuf, payload]);
}

// Parse one complete packet → { cmd, flag, payload }
function parsePacket(data) {
  if (!data.subarray(0, 4).equals(PREFIX)) throw new Error('Bad Gizwits packet prefix');
  let idx = 4, lengthVal = 0, shift = 0;
  while (true) {
    if (idx >= data.length) throw new Error('Incomplete varlen');
    const b = data[idx++];
    lengthVal |= (b & 0x7f) << shift;
    shift += 7;
    if ((b & 0x80) === 0) break;
  }
  if (idx + 3 > data.length) throw new Error('Not enough bytes for flag+cmd');
  const flag = data[idx++];
  const cmd = data.readUInt16BE(idx);
  idx += 2;
  return { cmd, flag, payload: data.subarray(idx) };
}

// Pull one complete packet off the front of a stream buffer.
// Returns { packet, rest } or null if the buffer doesn't hold a full packet yet.
function extractPacket(buf) {
  if (buf.length < 5) return null;
  if (!buf.subarray(0, 4).equals(PREFIX)) throw new Error('Bad packet prefix in stream');
  let idx = 4, lengthVal = 0, shift = 0;
  while (true) {
    if (idx >= buf.length) return null;
    const b = buf[idx++];
    lengthVal |= (b & 0x7f) << shift;
    shift += 7;
    if ((b & 0x80) === 0) break;
  }
  const totalLen = idx + lengthVal;
  if (buf.length < totalLen) return null;
  return { packet: buf.subarray(0, totalLen), rest: buf.subarray(totalLen) };
}

/* ── Bit packing helpers ──────────────────────────────────────
   Devices pack the bit attrs at byte_offset 0 into one integer group.
   "Swapped" devices store it big-endian (bit 0 = LSB of the LAST byte
   of the group); classic 2-byte group, dosers use 3 bytes (21 bits). */

function setSwappedBits(av, bitOff, lenBits, value, groupBytes = 2) {
  let n = 0n;
  for (let i = 0; i < groupBytes; i++) n = (n << 8n) | BigInt(av[i]);
  const mask = (1n << BigInt(lenBits)) - 1n;
  n &= ~(mask << BigInt(bitOff));
  n |= (BigInt(value) & mask) << BigInt(bitOff);
  for (let i = groupBytes - 1; i >= 0; i--) { av[i] = Number(n & 0xffn); n >>= 8n; }
}

function getSwappedBits(data, bitOff, lenBits, groupBytes = 2) {
  if (data.length < groupBytes) return 0;
  let n = 0n;
  for (let i = 0; i < groupBytes; i++) n = (n << 8n) | BigInt(data[i]);
  const mask = (1n << BigInt(lenBits)) - 1n;
  return Number((n >> BigInt(bitOff)) & mask);
}

function setNormalBits16(av, bitOff, lenBits, value) {
  let av16 = av[0] | (av[1] << 8);
  const mask = (1 << lenBits) - 1;
  av16 &= ~(mask << bitOff);
  av16 |= (value & mask) << bitOff;
  av[0] = av16 & 0xff;
  av[1] = (av16 >> 8) & 0xff;
}

function getNormalBits16(data, bitOff, lenBits) {
  if (data.length < 2) return 0;
  const av16 = data[0] | (data[1] << 8);
  return (av16 >> bitOff) & ((1 << lenBits) - 1);
}

function setBitsInByte(av, byteIndex, bitOff, lenBits, value) {
  const mask = (1 << lenBits) - 1;
  av[byteIndex] &= ~(mask << bitOff);
  av[byteIndex] |= (value & mask) << bitOff;
}

function getBitsInByte(data, byteIndex, bitOff, lenBits) {
  return (data[byteIndex] >> bitOff) & ((1 << lenBits) - 1);
}

module.exports = {
  DISCOVERY_REQUEST,
  encodeVarlen,
  buildPacket,
  parsePacket,
  extractPacket,
  setSwappedBits,
  getSwappedBits,
  setNormalBits16,
  getNormalBits16,
  setBitsInByte,
  getBitsInByte,
};
