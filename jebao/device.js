/* ════════════════════════════════════════════════════════════
   Gizwits LAN device — TCP connection, login, status, control.
   Node.js port of chrisc123/jebao_aqua-homeassistant (MIT).

   Sequence: TCP :12416 → passcode (0x06→0x07) → login (0x08→0x09)
   → status request (0x90→0x91) → ping/pong (0x15/0x16) keepalive.
   Writes are partial updates (0x93→0x94 ack). Devices also push
   unsolicited 0x91/0x93 status updates — that's what makes LAN
   mode instant.
════════════════════════════════════════════════════════════ */

const net = require('net');
const { EventEmitter } = require('events');
const {
  buildPacket, parsePacket, extractPacket,
  setSwappedBits, getSwappedBits,
  setNormalBits16, getNormalBits16,
  setBitsInByte, getBitsInByte,
} = require('./protocol');

const PING_INTERVAL_MS = 4000;   // >10s and the device drops the connection
const PONG_TIMEOUT_MS  = 10000;
const MAX_RETRY_MS     = 128000;

function needSwapped16(attrs) {
  return attrs.some(a =>
    a.position.byte_offset === 0 && a.position.unit === 'bit' &&
    a.position.bit_offset + a.position.len > 7);
}

function bitgroupBytesAtZero(attrs) {
  let maxEnd = 0;
  for (const a of attrs) {
    const p = a.position;
    if (p.byte_offset === 0 && p.unit === 'bit')
      maxEnd = Math.max(maxEnd, p.bit_offset + p.len);
  }
  return Math.ceil(maxEnd / 8);
}

class JebaoDevice extends EventEmitter {
  constructor({ ip, port = 12416, productKey = '', attrs = [], id = null }) {
    super();
    this.ip = ip;
    this.port = port;
    this.productKey = productKey;
    this.id = id || ip;

    this.allAttrs = attrs;
    this.writableAttrs = attrs.filter(a => a.type === 'status_writable');
    this.swapped16 = needSwapped16(attrs);
    this.bitgroupBytes = Math.max(2, bitgroupBytesAtZero(attrs));
    this.maxStatusLen = this._computeStatusLen();

    this.socket = null;
    this.buffer = Buffer.alloc(0);
    this.pending = new Map();   // key: cmd or `cmd:seqhex` → {resolve, reject, timer}
    this.status = null;         // { data: {attr: value}, timestamp }
    this.lastPong = 0;
    this.connected = false;     // TCP + login done
    this.lastError = null;

    this._shouldRun = false;
    this._retryMs = 2000;
    this._reconnectTimer = null;
    this._pingTimer = null;
    this._connecting = false;
  }

  get available() {
    return this.connected && this.status !== null &&
      (Date.now() - this.lastPong) < PONG_TIMEOUT_MS;
  }

  _computeStatusLen() {
    let maxLen = 0;
    for (const a of this.allAttrs) {
      const p = a.position;
      let end;
      if (p.unit === 'byte') end = p.byte_offset + p.len;
      else if (p.byte_offset === 0) end = Math.ceil((p.bit_offset + p.len) / 8);
      else end = p.byte_offset + 1;
      if (end > maxLen) maxLen = end;
    }
    return maxLen;
  }

  // ── Lifecycle ──────────────────────────────────────────────
  start() {
    if (this._shouldRun) return;
    this._shouldRun = true;
    this._connect();
  }

  stop() {
    this._shouldRun = false;
    clearTimeout(this._reconnectTimer);
    clearInterval(this._pingTimer);
    this._teardown();
  }

  _teardown() {
    const wasConnected = this.connected;
    this.connected = false;
    clearInterval(this._pingTimer);
    this._pingTimer = null;
    for (const [key, req] of this.pending) {
      clearTimeout(req.timer);
      req.reject(new Error('Connection closed'));
    }
    this.pending.clear();
    if (this.socket) {
      this.socket.removeAllListeners();
      this.socket.destroy();
      this.socket = null;
    }
    this.buffer = Buffer.alloc(0);
    if (wasConnected) this.emit('connection', false);
  }

  _scheduleReconnect() {
    if (!this._shouldRun) return;
    clearTimeout(this._reconnectTimer);
    this._reconnectTimer = setTimeout(() => this._connect(), this._retryMs);
    this._retryMs = Math.min(this._retryMs * 2, MAX_RETRY_MS);
  }

  async _connect() {
    if (this._connecting || this.connected || !this._shouldRun) return;
    this._connecting = true;
    try {
      await this._openSocket();

      // Passcode request (0x06 → 0x07). Payload: [len u16][passcode]
      const passResp = await this._request(0x06, 0x07, Buffer.alloc(0), 5000);
      if (passResp.length < 2) throw new Error('No passcode length in response');
      const passLen = passResp.readUInt16BE(0);
      if (passLen === 0) throw new Error('Device not in binding mode (passcode=0)');
      const passcode = passResp.subarray(2, 2 + passLen);

      // Login (0x08 → 0x09). Payload: [len u16][passcode]; resp[0]===0 = OK
      const loginPayload = Buffer.concat([Buffer.from([passLen >> 8, passLen & 0xff]), passcode]);
      const loginResp = await this._request(0x08, 0x09, loginPayload, 5000);
      if (!loginResp.length || loginResp[0] !== 0)
        throw new Error(`Login handshake failed (code ${loginResp[0]})`);

      this.connected = true;
      this.lastPong = Date.now();
      this.lastError = null;
      this._retryMs = 2000;

      // ESP32-C3 firmware sends two login responses back to back — let the
      // second one land before talking again.
      await new Promise(r => setTimeout(r, 200));

      await this.requestStatus();

      this._pingTimer = setInterval(() => this._ping(), PING_INTERVAL_MS);
      console.log(`[jebao] connected to ${this.ip} (${this.productKey.slice(0, 8)}…)`);
      this.emit('connection', true);
    } catch (e) {
      this.lastError = e.message;
      console.log(`[jebao] ${this.ip} connect failed: ${e.message}`);
      this._teardown();
      this._scheduleReconnect();
    } finally {
      this._connecting = false;
    }
  }

  _openSocket() {
    return new Promise((resolve, reject) => {
      const sock = new net.Socket();
      const onError = (e) => { sock.destroy(); reject(e); };
      sock.setTimeout(3000, () => onError(new Error('TCP connect timeout')));
      sock.once('error', onError);
      sock.connect(this.port, this.ip, () => {
        sock.setTimeout(0);
        sock.removeListener('error', onError);
        this.socket = sock;
        sock.on('data', (chunk) => this._onData(chunk));
        sock.on('error', (e) => { this.lastError = e.message; });
        sock.on('close', () => {
          if (this.connected || this._shouldRun) {
            this._teardown();
            this._scheduleReconnect();
          }
        });
        resolve();
      });
    });
  }

  async _ping() {
    if (!this.socket || !this.connected) return;
    try {
      this.socket.write(buildPacket(0x15));
    } catch (_) {}
    if (Date.now() - this.lastPong > PONG_TIMEOUT_MS) {
      console.log(`[jebao] ${this.ip} pong timeout — reconnecting`);
      this._teardown();
      this._scheduleReconnect();
    }
  }

  // ── Incoming data ──────────────────────────────────────────
  _onData(chunk) {
    this.buffer = Buffer.concat([this.buffer, chunk]);
    while (true) {
      let extracted;
      try { extracted = extractPacket(this.buffer); }
      catch (e) { this.buffer = Buffer.alloc(0); return; }
      if (!extracted) return;
      this.buffer = Buffer.from(extracted.rest);
      try {
        const { cmd, payload } = parsePacket(extracted.packet);
        this._handlePacket(cmd, payload);
      } catch (_) {}
    }
  }

  _handlePacket(cmd, payload) {
    // Passcode / login responses
    if (cmd === 0x07 || cmd === 0x09) return this._resolvePending(String(cmd), payload);

    // Pong
    if (cmd === 0x16) { this.lastPong = Date.now(); return; }

    // Status (solicited 0x91 or unsolicited 0x91/0x93 push)
    if (cmd === 0x91 || cmd === 0x93) {
      if (this._resolvePending(String(cmd), payload)) return;
      if (payload.length < this.maxStatusLen) return;
      this._applyStatus(payload.subarray(payload.length - this.maxStatusLen));
      return;
    }

    // Partial-update ack: [seq 4B]…[status bytes]. Newer ESP32-C3 firmware
    // prefixes the body with the UID, so status bytes are read from the end.
    if (cmd === 0x94) {
      if (payload.length < 4) return;
      const seqHex = payload.subarray(0, 4).toString('hex');
      this._resolvePending(`94:${seqHex}`, payload);
      return;
    }
  }

  _resolvePending(key, payload) {
    const req = this.pending.get(key);
    if (!req) return false;
    this.pending.delete(key);
    clearTimeout(req.timer);
    req.resolve(payload);
    return true;
  }

  _request(cmdSend, cmdRecv, payload, timeoutMs, seqHex = null) {
    return new Promise((resolve, reject) => {
      const key = seqHex ? `${cmdRecv.toString(16)}:${seqHex}` : String(cmdRecv);
      const timer = setTimeout(() => {
        this.pending.delete(key);
        reject(new Error(`No response for cmd 0x${cmdRecv.toString(16)} within ${timeoutMs}ms`));
      }, timeoutMs);
      this.pending.set(key, { resolve, reject, timer });
      this.socket.write(buildPacket(cmdSend, payload));
    });
  }

  // ── Status ─────────────────────────────────────────────────
  async requestStatus(timeoutMs = 5000) {
    if (!this.connected && !this._connecting) throw new Error('Device not connected');
    const resp = await this._request(0x90, 0x91, Buffer.from([0x02]), timeoutMs);
    if (!resp.length || (resp[0] !== 0x03 && resp[0] !== 0x04))
      throw new Error('Unexpected status response format');
    this._applyStatus(resp.subarray(1));
    return this.status;
  }

  _applyStatus(data) {
    const result = {};
    for (const attr of this.allAttrs) {
      const p = attr.position;
      if (p.byte_offset >= data.length) continue;
      let val = null;
      if (attr.data_type === 'bool' || attr.data_type === 'enum') {
        const raw = this._decodeBits(data, p.byte_offset, p.bit_offset, p.len, p.unit);
        val = attr.data_type === 'bool' ? !!raw : raw;
      } else if (attr.data_type === 'uint8') {
        val = data[p.byte_offset];
      } else if (attr.data_type === 'binary') {
        const lenBytes = p.unit === 'byte' ? p.len : Math.ceil(p.len / 8);
        val = data.subarray(p.byte_offset, p.byte_offset + lenBytes).toString('hex');
      }
      result[attr.name] = val;
    }
    this.status = { data: result, timestamp: Date.now() };
    this.emit('status', this.status);
  }

  _decodeBits(data, bo, bitOff, lenBits, unit) {
    if (unit !== 'bit') return data[bo];
    if (bo === 0 && this.swapped16) return getSwappedBits(data, bitOff, lenBits, this.bitgroupBytes);
    if (bo === 0) return getNormalBits16(data, bitOff, lenBits);
    return getBitsInByte(data, bo, bitOff, lenBits);
  }

  // ── Control (partial update 0x93 → 0x94) ───────────────────
  async setAttributes(updates, timeoutMs = 3000) {
    if (!this.connected) throw new Error('Device not connected');
    if (!this.writableAttrs.length) throw new Error('No writable attributes for this device');

    const maxId = Math.max(...this.writableAttrs.map(a => a.id));
    const attrFlags = Buffer.alloc(Math.floor(maxId / 8) + 1);

    let maxOffset = 0;
    for (const a of this.writableAttrs) {
      const p = a.position;
      const end = p.unit === 'byte' ? p.byte_offset + p.len : p.byte_offset + 1;
      if (end > maxOffset) maxOffset = end;
    }
    if (this.writableAttrs.some(a => a.position.byte_offset === 0))
      maxOffset = Math.max(maxOffset, this.bitgroupBytes);
    const attrValues = Buffer.alloc(maxOffset);

    const byName = Object.fromEntries(this.writableAttrs.map(a => [a.name, a]));
    for (const [name, value] of Object.entries(updates)) {
      const attr = byName[name];
      if (!attr) throw new Error(`Attribute '${name}' is not writable on this device`);
      this._encodeWritable(attr, value, attrFlags, attrValues);
    }

    const seq = Buffer.alloc(4);
    seq.writeUInt32BE(Math.floor(Date.now() / 1000) & 0xffff);
    const payload = Buffer.concat([seq, Buffer.from([0x01]), attrFlags, attrValues]);
    return this._request(0x93, 0x94, payload, timeoutMs, seq.toString('hex'));
  }

  _encodeWritable(attr, value, attrFlags, attrValues) {
    // Flag the attribute id. Flag bytes are stored reversed: highest ids first.
    const byteIndex = Math.floor(attr.id / 8);
    attrFlags[attrFlags.length - 1 - byteIndex] |= 1 << (attr.id % 8);

    const p = attr.position;
    const dtype = attr.data_type;
    if (dtype === 'bool' || dtype === 'enum') {
      const valInt = dtype === 'bool'
        ? (value === true || value === 1 || String(value).toLowerCase() === 'true' ? 1 : 0)
        : parseInt(value, 10);
      if (p.unit === 'bit') {
        if (p.byte_offset === 0 && this.swapped16)
          setSwappedBits(attrValues, p.bit_offset, p.len, valInt, this.bitgroupBytes);
        else if (p.byte_offset === 0)
          setNormalBits16(attrValues, p.bit_offset, p.len, valInt);
        else
          setBitsInByte(attrValues, p.byte_offset, p.bit_offset, p.len, valInt);
      } else {
        attrValues[p.byte_offset] = valInt & 0xff;
      }
    } else if (dtype === 'uint8') {
      attrValues[p.byte_offset] = parseInt(value, 10) & 0xff;
    } else if (dtype === 'binary') {
      const lenBytes = p.unit === 'byte' ? p.len : Math.ceil(p.len / 8);
      const valBytes = Buffer.from(String(value), 'hex');
      valBytes.copy(attrValues, p.byte_offset, 0, Math.min(lenBytes, valBytes.length));
    } else {
      throw new Error(`Unsupported data_type ${dtype} for '${attr.name}'`);
    }
  }
}

module.exports = { JebaoDevice };
