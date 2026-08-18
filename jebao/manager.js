/* ════════════════════════════════════════════════════════════
   Jebao device manager — registry of configured devices, model
   definitions, and UI-shaped snapshots for the dashboard.
   Model JSONs + device configs from chrisc123/jebao_aqua-homeassistant (MIT).
════════════════════════════════════════════════════════════ */

const fs = require('fs');
const path = require('path');
const { JebaoDevice } = require('./device');
const { discover, probe } = require('./discovery');

// Chinese enum values from the Gizwits datapoint definitions → English labels.
const ENUM_LABELS = {
  '停机': 'Off',
  '喂食': 'Feeding',
  '恒流造浪': 'Constant Flow',
  '正弦造浪': 'Sine Wave',
  '经典造浪': 'Square Wave',
  '随机造浪': 'Random Wave',
  '自动': 'Auto',
  '手动': 'Manual',
  '早晨': 'Morning',
  '日出': 'Sunrise',
  '白天': 'Daytime',
  '日落': 'Sunset',
  '夜晚': 'Night',
  '定时': 'Timed',
  '主机': 'Primary',
  '从机': 'Secondary',
  '独立': 'Independent',
  '校准1': 'Calibration 1',
  '校准2': 'Calibration 2',
  '校准3': 'Calibration 3',
  '校准4': 'Calibration 4',
  '校准5': 'Calibration 5',
  '校准6': 'Calibration 6',
  '校准7': 'Calibration 7',
  '校准8': 'Calibration 8',
};

const DEVICE_TYPE_LABELS = {
  wavemaker:  'Wavemaker',
  returnpump: 'Return Pump',
  doser:      'Dosing Pump',
  light:      'LED Light',
};

// Attr names that read better with a human label.
const ATTR_LABELS = {
  SwitchON: 'Power', switch: 'Power', Switch: 'Power', master: 'Master',
  PulseTide: 'Tidal Mode', FeedSwitch: 'Feed Mode', TimerON: 'Timer',
  Timer: 'Timer', TimerOn: 'Timer', FeedTimer: 'Feed Timer',
  Mode: 'Wave Mode', mode: 'Mode', Linkage: 'Linkage', AutoMode: 'Auto Mode',
  Flow: 'Flow %', flow: 'Flow %', nightflow: 'Night Flow %',
  Frequency: 'Frequency', frequency: 'Frequency',
  FeedTime: 'Feed Time (min)', Motor_Speed: 'Speed %',
  ASYC: 'Async', CALSW: 'Calibration', CALSet: 'Calibration Channel',
  channelTTL: 'Channel Count',
  Fault_Overcurrent: 'Overcurrent', Fault_Overvoltage: 'Overvoltage',
  Fault_OverTemp: 'Over Temperature', Fault_Undervoltage: 'Undervoltage',
  Fault_Lockedrotor: 'Locked Rotor', Fault_no_liveload: 'No Load',
  Fault_UART: 'Controller Link Fault', OpenCircuit: 'Open Circuit',
  OverTemp: 'Over Temperature', OverCurrent: 'Overcurrent', Fault_Fan: 'Fan Fault',
};

function attrLabel(name) {
  if (ATTR_LABELS[name]) return ATTR_LABELS[name];
  const m = name.match(/^channe(\d)$/);          // model JSONs really spell it "channe1"
  if (m) return `Channel ${m[1]}`;
  const t = name.match(/^Timer(\d)ON$/);
  if (t) return `Timer ${t[1]}`;
  const i = name.match(/^IntervalT(\d)$/);
  if (i) return `Interval ${i[1]}`;
  const c = name.match(/^Calib(\d)$/);
  if (c) return `Calibration ${c[1]}`;
  const col = name.match(/^[cv]olor_(\w+)(\d?)$/); // color_red / volor_violet (sic)
  if (col) return col[1][0].toUpperCase() + col[1].slice(1) + (col[2] || '');
  return name.replace(/_/g, ' ');
}

class JebaoManager {
  constructor({ modelsDir, loadDevices, saveDevices }) {
    this.modelsDir = modelsDir;
    this.loadDevices = loadDevices;   // () => [{id, ip, productKey, name}]
    this.saveDevices = saveDevices;   // (list) => void
    this.devices = new Map();         // id → JebaoDevice
    this.deviceMeta = new Map();      // id → {id, ip, productKey, name}
    this._defCache = new Map();
    this._deviceConfigs = null;
  }

  // ── Model definitions ──────────────────────────────────────
  hasDefinition(productKey) {
    return fs.existsSync(path.join(this.modelsDir, `${productKey}.json`));
  }

  loadDefinition(productKey) {
    if (this._defCache.has(productKey)) return this._defCache.get(productKey);
    const file = path.join(this.modelsDir, `${productKey}.json`);
    if (!fs.existsSync(file)) throw new Error(`No device definition for product key ${productKey}`);
    const raw = fs.readFileSync(file, 'utf8').replace(/^﻿/, '');
    const data = JSON.parse(raw);
    const attrs = [];
    for (const ent of data.entities || [])
      for (const at of ent.attrs || []) attrs.push(at);
    this._defCache.set(productKey, attrs);
    return attrs;
  }

  deviceConfig(productKey) {
    if (!this._deviceConfigs) {
      try {
        const raw = fs.readFileSync(path.join(this.modelsDir, 'device_configs.json'), 'utf8');
        this._deviceConfigs = JSON.parse(raw).device_configs || {};
      } catch (_) { this._deviceConfigs = {}; }
    }
    let cfg = this._deviceConfigs[productKey];
    if (!cfg) return null;
    if (cfg.inherits) cfg = this._deviceConfigs[cfg.inherits] || cfg;
    // One legacy entry has its platform lists at the top level.
    const platforms = cfg.platforms || cfg;
    return { deviceType: cfg.device_type || 'unknown', platforms };
  }

  // ── Registry ───────────────────────────────────────────────
  start() {
    for (const meta of this.loadDevices()) {
      try { this._spawn(meta); }
      catch (e) { console.log(`[jebao] skipping ${meta.ip}: ${e.message}`); }
    }
  }

  stop() {
    for (const dev of this.devices.values()) dev.stop();
    this.devices.clear();
    this.deviceMeta.clear();
  }

  _spawn(meta) {
    const attrs = this.loadDefinition(meta.productKey);
    const dev = new JebaoDevice({ ip: meta.ip, productKey: meta.productKey, attrs, id: meta.id });
    this.devices.set(meta.id, dev);
    this.deviceMeta.set(meta.id, meta);
    dev.start();
    return dev;
  }

  _persist() {
    this.saveDevices([...this.deviceMeta.values()]);
  }

  addDevice({ ip, productKey, name, uid }) {
    if (!ip || !productKey) throw new Error('ip and productKey are required');
    const id = uid || ip.replace(/\./g, '-');
    if (this.devices.has(id)) throw new Error('Device already added');
    const cfg = this.deviceConfig(productKey);
    const meta = {
      id, ip, productKey, uid: uid || '',
      name: name || (cfg ? DEVICE_TYPE_LABELS[cfg.deviceType] || 'Jebao Device' : 'Jebao Device'),
    };
    this._spawn(meta);
    this._persist();
    return meta;
  }

  removeDevice(id) {
    const dev = this.devices.get(id);
    if (!dev) throw new Error('Device not found');
    dev.stop();
    this.devices.delete(id);
    this.deviceMeta.delete(id);
    this._persist();
  }

  renameDevice(id, name) {
    const meta = this.deviceMeta.get(id);
    if (!meta) throw new Error('Device not found');
    meta.name = name;
    this._persist();
    return meta;
  }

  async setAttributes(id, updates) {
    const dev = this.devices.get(id);
    if (!dev) throw new Error('Device not found');
    await dev.setAttributes(updates);
    // Devices normally push the new state; poll once as a fallback so the UI
    // refresh right after a toggle sees the change.
    setTimeout(() => { dev.requestStatus().catch(() => {}); }, 400);
  }

  // ── Discovery ──────────────────────────────────────────────
  _decorate(d) {
    const known = new Set([...this.deviceMeta.values()].map(m => m.ip));
    return {
      ...d,
      supported: this.hasDefinition(d.productKey),
      alreadyAdded: known.has(d.ip) || (d.uidAscii && this.devices.has(d.uidAscii)),
    };
  }

  async discover(opts = {}) {
    const found = await discover(opts);
    const out = found.map(d => this._decorate(d));
    for (const d of out)
      if (!d.supported)
        console.log(`[jebao] ${d.ip} answered with product key ${d.productKey}, which has no model ` +
                    `definition — report it to chrisc123/jebao_aqua-homeassistant`);
    return out;
  }

  // Ask one address directly. Devices that never answer the broadcast —
  // different VLAN, AP client isolation, sleepy Wi-Fi radio — still reply
  // to a unicast probe.
  async probeIp(ip) {
    if (!ip || !/^(\d{1,3}\.){3}\d{1,3}$/.test(ip.trim())) throw new Error('A valid IPv4 address is required');
    const found = await probe(ip.trim());
    return found ? this._decorate(found) : null;
  }

  // Manual add: probe first so we learn the product key and uid, and so a
  // typo fails here rather than as a silent never-connecting device.
  async addByIp(ip, { name, productKey } = {}) {
    const found = await this.probeIp(ip);
    const pk = productKey || (found && found.productKey);
    if (!pk)
      throw new Error(`No Jebao device answered at ${ip}. Check the IP in your router's client list and that the device is on Wi-Fi.`);
    if (!this.hasDefinition(pk))
      throw new Error(`Device at ${ip} reports product key ${pk}, which has no model definition yet.`);
    const meta = this.addDevice({
      ip: ip.trim(),
      productKey: pk,
      name,
      uid: found ? (found.uidAscii || found.uid) : undefined,
    });
    console.log(`[jebao] added ${meta.ip} by IP — ${meta.productKey} (${meta.name})`);
    return meta;
  }

  // ── Snapshots for the UI / AI ──────────────────────────────
  snapshot() {
    return [...this.deviceMeta.values()].map(meta => {
      const dev = this.devices.get(meta.id);
      const cfg = this.deviceConfig(meta.productKey);
      const deviceType = cfg ? cfg.deviceType : 'unknown';
      const data = dev && dev.status ? dev.status.data : {};

      // Which attrs to surface: the curated platform lists when we have them,
      // otherwise every simple writable attr.
      let controlNames = null;
      if (cfg) {
        const p = cfg.platforms;
        controlNames = new Set([
          ...(p.switch || []), ...(p.select || []), ...(p.number || []),
        ]);
      }

      const controls = [];
      const faults = [];
      for (const attr of dev ? dev.allAttrs : []) {
        const isFault = attr.type === 'fault' ||
          (cfg && (cfg.platforms.binary_sensor || []).includes(attr.name));
        if (isFault) {
          faults.push({ name: attr.name, label: attrLabel(attr.name), active: data[attr.name] === true });
          continue;
        }
        if (attr.type !== 'status_writable') continue;
        if (attr.data_type === 'binary') continue;   // schedules etc — app-programmed
        if (controlNames && !controlNames.has(attr.name)) continue;

        const control = {
          name: attr.name,
          label: attrLabel(attr.name),
          value: data[attr.name] !== undefined ? data[attr.name] : null,
        };
        if (attr.data_type === 'bool') control.kind = 'switch';
        else if (attr.data_type === 'enum') {
          control.kind = 'select';
          control.options = (attr.enum || []).map((v, i) => ({ value: i, label: ENUM_LABELS[v] || v }));
        } else if (attr.data_type === 'uint8') {
          control.kind = 'number';
          control.min = attr.uint_spec ? attr.uint_spec.min : 0;
          control.max = attr.uint_spec ? attr.uint_spec.max : 255;
        } else continue;
        controls.push(control);
      }

      return {
        id: meta.id,
        name: meta.name,
        ip: meta.ip,
        productKey: meta.productKey,
        deviceType,
        deviceTypeLabel: DEVICE_TYPE_LABELS[deviceType] || 'Jebao Device',
        connected: dev ? dev.available : false,
        lastError: dev ? dev.lastError : null,
        controls,
        faults,
      };
    });
  }

  // Compact context for the AI insight/chat endpoints.
  aiContext() {
    return this.snapshot().map(d => ({
      name: d.name,
      type: d.deviceTypeLabel,
      connected: d.connected,
      settings: Object.fromEntries(d.controls.map(c => {
        let v = c.value;
        if (c.kind === 'select' && c.options && v !== null) {
          const opt = c.options.find(o => o.value === v);
          if (opt) v = opt.label;
        }
        return [c.label, v];
      })),
      activeFaults: d.faults.filter(f => f.active).map(f => f.label),
    }));
  }
}

module.exports = { JebaoManager, DEVICE_TYPE_LABELS };
