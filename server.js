const express = require('express');
const path    = require('path');
const fs      = require('fs');
const { JebaoManager } = require('./jebao/manager');

const app           = express();
const PORT          = process.env.PORT || 3000;
const SETTINGS_FILE      = path.join(__dirname, 'settings.json');
const PROG_CACHE_FILE    = path.join(__dirname, 'prog_cache.json');
const HISTORY_FILE       = path.join(__dirname, 'outlet_history.json');
const WATER_QUALITY_FILE = path.join(__dirname, 'water_quality.json');

// ── AI system prompt ──────────────────────────────────────────────────────────
const REEF_SYSTEM_PROMPT = `You are a reef tank assistant embedded in a self-hosted Neptune Apex dashboard.
You have access to real-time data from the user's saltwater reef aquarium controller.

Outlet state codes: AON=Auto On, AOF=Auto Off, MON=Manual On, MOF=Manual Off, TON=Timer On, TOF=Timer Off.
AON/AOF = outlet following its program (healthy). MON/MOF = manual override (flag if >2 hours).

Normal reef parameters: Temp 76–80°F, pH 8.1–8.4.
Kalk doser runtime: 10–30 min/day is typical. >60 min/day may indicate a pH or dosing issue.

You may also see data from Jebao Wi-Fi devices (wavemakers, return pumps, dosing pumps,
LED lights) controlled locally by this dashboard. Flag any active Jebao faults and any
device showing connected=false.

Response style:
- Be concise and direct — this is a dashboard widget.
- For the insight card: return ONLY a valid JSON array of 2–3 short insight strings. No extra text.
- For chat: plain conversational text, no markdown headers. Use • for bullets if needed.
- Flag anything needing attention: pH out of range, manual overrides >2h, temp drift, unusual kalk runtime.`;

// ── Program cache ─────────────────────────────────────────────────────────────
function loadProgCache() {
  try {
    if (fs.existsSync(PROG_CACHE_FILE))
      return JSON.parse(fs.readFileSync(PROG_CACHE_FILE, 'utf8'));
  } catch (_) {}
  return {};
}
function saveProgCache(cache) {
  fs.writeFileSync(PROG_CACHE_FILE, JSON.stringify(cache, null, 2));
}

// ── Outlet runtime history ────────────────────────────────────────────────────
function loadHistory() {
  try {
    if (fs.existsSync(HISTORY_FILE))
      return JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8'));
  } catch (_) {}
  return {};
}
function saveHistory(h) {
  const keys = Object.keys(h).sort();
  if (keys.length > 8) keys.slice(0, keys.length - 8).forEach(k => delete h[k]);
  fs.writeFileSync(HISTORY_FILE, JSON.stringify(h, null, 2));
}

function toDateKey(unixSec) {
  return new Date(unixSec * 1000).toISOString().slice(0, 10);
}

async function updateOutletHistory() {
  try {
    if (!firmwareMode) return;
    const data    = await apexFetch('GET', `/ilog`);
    const records = data.ilog && data.ilog.record;
    if (!records || !records.length) return;

    const history = loadHistory();
    const byDate  = {};
    for (const rec of records) {
      const dk = toDateKey(rec.date);
      if (!byDate[dk]) byDate[dk] = [];
      byDate[dk].push(rec);
    }

    for (const [dateKey, recs] of Object.entries(byDate)) {
      if (!history[dateKey]) history[dateKey] = {};
      const minutesOn = {};
      for (let i = 0; i < recs.length; i++) {
        const rec = recs[i];
        const intervalMin = i < recs.length - 1 ? (recs[i + 1].date - rec.date) / 60 : 10;
        for (const field of rec.data) {
          if (!field.name.endsWith('W')) continue;
          const watts = parseFloat(field.value);
          if (watts > 0) {
            const outletName = field.name.slice(0, -1);
            minutesOn[outletName] = (minutesOn[outletName] || 0) + intervalMin;
          }
        }
      }
      for (const [name, mins] of Object.entries(minutesOn)) {
        history[dateKey][name] = Math.round(mins);
      }
    }
    saveHistory(history);
  } catch (e) {
    console.warn('[history] update failed:', e.message);
  }
}

// ── Water quality ─────────────────────────────────────────────────────────────
function loadWaterQuality() {
  try {
    if (fs.existsSync(WATER_QUALITY_FILE))
      return JSON.parse(fs.readFileSync(WATER_QUALITY_FILE, 'utf8'));
  } catch (_) {}
  return [];
}
function saveWaterQuality(records) {
  fs.writeFileSync(WATER_QUALITY_FILE, JSON.stringify(records, null, 2));
}

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Settings ──────────────────────────────────────────────────────────────────
function loadSettings() {
  try {
    if (fs.existsSync(SETTINGS_FILE))
      return JSON.parse(fs.readFileSync(SETTINGS_FILE, 'utf8'));
  } catch (_) {}
  return { ip: '', username: 'admin', password: '', anthropicApiKey: '' };
}
function saveSettings(s) {
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(s, null, 2));
}

// ── Jebao devices (Gizwits LAN) ───────────────────────────────────────────────
const jebao = new JebaoManager({
  modelsDir: path.join(__dirname, 'jebao', 'models'),
  loadDevices: () => loadSettings().jebaoDevices || [],
  saveDevices: (list) => {
    const s = loadSettings();
    s.jebaoDevices = list;
    saveSettings(s);
  },
});

// ── Firmware mode detection ───────────────────────────────────────────────────
let sessionCookie = null;
let firmwareMode  = null;
let detectingLock = null;

function basicAuthHeader() {
  const { username, password } = loadSettings();
  return `Basic ${Buffer.from(`${username}:${password}`).toString('base64')}`;
}

async function detectFirmware() {
  if (detectingLock) return detectingLock;
  detectingLock = _doDetect().finally(() => { detectingLock = null; });
  return detectingLock;
}
async function _doDetect() {
  const { ip, username, password } = loadSettings();
  if (!ip) throw new Error('Apex IP not configured — go to Settings first.');

  console.log(`[auth] probing http://${ip}/rest/login`);
  try {
    const res  = await fetch(`http://${ip}/rest/login`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ login: username, password, remember_me: false }),
      signal:  AbortSignal.timeout(8000),
    });
    const text = await res.text();
    console.log(`[auth] /rest/login → ${res.status}  body: ${text.slice(0, 100)}`);

    if (res.ok) {
      let data = {};
      try { data = JSON.parse(text); } catch (_) {}
      if (data['connect.sid']) {
        sessionCookie = `connect.sid=${data['connect.sid']}`;
        firmwareMode  = 'modern';
        console.log('[auth] ✓ modern firmware — session cookie from JSON body');
        return;
      }
      const raw = typeof res.headers.getSetCookie === 'function'
        ? res.headers.getSetCookie()
        : (res.headers.get('set-cookie') || '').split(',');
      const cookies = raw.map(c => c.split(';')[0].trim()).filter(Boolean);
      if (cookies.length) {
        sessionCookie = cookies.join('; ');
        firmwareMode  = 'modern';
        console.log('[auth] ✓ modern firmware — session cookie from Set-Cookie');
        return;
      }
      firmwareMode  = 'modern';
      sessionCookie = null;
      console.log('[auth] modern firmware — login OK but no cookie, will use Basic Auth on /rest/');
      return;
    }
    if (res.status === 401) throw new Error(`Invalid credentials (401). Check username/password in Settings.`);
    if (res.status === 404 || res.status === 405) {
      console.log('[auth] /rest/login not found — legacy firmware detected');
      firmwareMode = 'legacy';
      return;
    }
  } catch (e) {
    if (e.message.includes('Invalid credentials')) throw e;
    if (e.message.includes('not configured')) throw e;
    console.log(`[auth] /rest/login unreachable (${e.message}) — trying legacy`);
    firmwareMode = 'legacy';
  }

  if (firmwareMode === 'legacy') {
    console.log(`[auth] verifying legacy: GET http://${loadSettings().ip}/cgi-bin/status.json`);
    try {
      const res = await fetch(`http://${loadSettings().ip}/cgi-bin/status.json`, {
        headers: { Authorization: basicAuthHeader() },
        signal:  AbortSignal.timeout(8000),
      });
      console.log(`[auth] /cgi-bin/status.json → ${res.status}`);
      if (res.status === 401) throw new Error('Invalid credentials (401). Check username/password in Settings.');
      if (!res.ok) throw new Error(`Legacy status endpoint returned ${res.status}`);
      console.log('[auth] ✓ legacy firmware confirmed');
    } catch (e) {
      if (e.message.includes('Invalid credentials')) throw e;
      throw new Error(`Cannot reach Apex at ${loadSettings().ip}: ${e.message}`);
    }
  }
}

// ── Core fetch wrapper ────────────────────────────────────────────────────────
async function apexFetch(method, path, body, retry = true) {
  const { ip } = loadSettings();
  if (!ip) throw new Error('Apex IP not configured — go to Settings first.');
  if (!firmwareMode) await detectFirmware();

  let url, headers = { 'Content-Type': 'application/json', Accept: 'application/json' };

  if (firmwareMode === 'legacy') {
    url = `http://${ip}${path}`;
    headers['Authorization'] = basicAuthHeader();
  } else {
    url = `http://${ip}/rest${path}`;
    if (sessionCookie) headers['Cookie'] = sessionCookie;
    else               headers['Authorization'] = basicAuthHeader();
  }

  const opts = { method, headers, signal: AbortSignal.timeout(10000) };
  if (body) opts.body = JSON.stringify(body);

  const res  = await fetch(url, opts);
  const text = await res.text();
  console.log(`[proxy] ${method} ${url} → ${res.status}`);

  if (res.status === 401 && retry) {
    sessionCookie = null;
    firmwareMode  = null;
    await detectFirmware();
    return apexFetch(method, path, body, false);
  }

  if (!res.ok) throw new Error(`Apex ${res.status}: ${text.replace(/<[^>]+>/g, '').trim().slice(0, 120)}`);
  try { return JSON.parse(text); } catch (_) { return { raw: text }; }
}

// ── Legacy CGI form POST ──────────────────────────────────────────────────────
async function apexCgiPost(formBody) {
  const { ip } = loadSettings();
  const url = `http://${ip}/cgi-bin/status.cgi`;
  const res = await fetch(url, {
    method:  'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Authorization: basicAuthHeader() },
    body:    formBody,
    signal:  AbortSignal.timeout(10000),
  });
  console.log(`[proxy] POST /cgi-bin/status.cgi → ${res.status}`);
  if (res.status === 401) throw new Error('Invalid credentials.');
  return { ok: true };
}

// ── AI — build tank context ───────────────────────────────────────────────────
async function buildTankContext() {
  const statusPath = firmwareMode === 'legacy' ? `/cgi-bin/status.json` : `/status?_=${Date.now()}`;
  const status  = await apexFetch('GET', statusPath);
  const ilogData = await apexFetch('GET', `/ilog`);
  const records  = (ilogData.ilog && ilogData.ilog.record) || [];

  const probes = (status.inputs || [])
    .filter(p => !isNaN(parseFloat(p.value)))
    .map(p => ({ name: p.name, type: p.type || p.name, value: parseFloat(p.value) }));

  const outlets = (status.outputs || []).map(o => ({
    name:  o.name,
    did:   o.did,
    type:  o.type,
    state: Array.isArray(o.status) ? o.status[0] : (o.state || ''),
  }));

  function extractSeries(type) {
    const pts = [];
    for (const rec of records) {
      const f = rec.data.find(d =>
        (d.type || '').toLowerCase() === type.toLowerCase() ||
        (d.name || '').toLowerCase() === type.toLowerCase()
      );
      if (f) pts.push(parseFloat(f.value));
    }
    const MAX = 30;
    return pts.length <= MAX ? pts : pts.filter((_, i) => i % Math.ceil(pts.length / MAX) === 0);
  }

  const history  = loadHistory();
  const today    = new Date().toISOString().slice(0, 10);

  let jebaoDevices = [];
  try { jebaoDevices = jebao.aiContext(); } catch (_) {}

  return {
    timestamp:     new Date().toISOString(),
    probes,
    outlets,
    probeSeries:   { Temp: extractSeries('Temp'), pH: extractSeries('pH') },
    todayRuntimes: history[today] || {},
    outletHistory: history,
    jebaoDevices,
  };
}

// ── Settings routes ───────────────────────────────────────────────────────────
app.get('/api/settings', (_req, res) => {
  const s = loadSettings();
  res.json({ ip: s.ip, username: s.username, passwordSet: !!s.password, apiKeySet: !!s.anthropicApiKey });
});

app.put('/api/settings', (req, res) => {
  const { ip, username, password, anthropicApiKey } = req.body;
  if (!ip) return res.status(400).json({ error: 'IP is required' });
  const existing = loadSettings();
  saveSettings({
    ...existing,   // keep jebaoDevices and any future keys
    ip:             ip.trim(),
    username:       username || 'admin',
    password:       password || existing.password || '',
    anthropicApiKey: anthropicApiKey || existing.anthropicApiKey || '',
  });
  sessionCookie = null;
  firmwareMode  = null;
  res.json({ ok: true });
});

// ── Status ────────────────────────────────────────────────────────────────────
app.get('/api/status', async (_req, res) => {
  try {
    if (!firmwareMode) await detectFirmware();
    const path = firmwareMode === 'legacy' ? `/cgi-bin/status.json` : `/status?_=${Date.now()}`;
    res.json(await apexFetch('GET', path));
  } catch (e) { res.status(502).json({ error: e.message }); }
});

// ── Info ──────────────────────────────────────────────────────────────────────
app.get('/api/info', async (_req, res) => {
  try {
    if (!firmwareMode) await detectFirmware();
    if (firmwareMode === 'legacy') return res.json(await apexFetch('GET', `/cgi-bin/status.json`));
    try {
      return res.json(await apexFetch('GET', `/info?_=${Date.now()}`));
    } catch (e) {
      if (e.message.includes('404')) return res.json(await apexFetch('GET', `/status?_=${Date.now()}`));
      throw e;
    }
  } catch (e) { res.status(502).json({ error: e.message }); }
});

// ── All outputs (for programming tab) ────────────────────────────────────────
app.get('/api/all-outputs', async (_req, res) => {
  try {
    if (!firmwareMode) await detectFirmware();
    const path = firmwareMode === 'legacy' ? `/cgi-bin/status.json` : `/status?_=${Date.now()}`;
    const data = await apexFetch('GET', path);
    const outputs = (data.outputs || []).map(o => ({
      did:   o.did,
      name:  o.name,
      type:  o.type,
      state: Array.isArray(o.status) ? o.status[0] : (o.state || ''),
    }));
    res.json(outputs);
  } catch (e) { res.status(502).json({ error: e.message }); }
});

// ── Outlet control ────────────────────────────────────────────────────────────
app.put('/api/outlets/:did', async (req, res) => {
  const { mode, name } = req.body;
  const did = req.params.did;
  try {
    if (!firmwareMode) await detectFirmware();

    if (firmwareMode === 'legacy') {
      const stateNum = { on:'2', off:'1', auto:'0' }[mode] || '0';
      const outletName = encodeURIComponent(name || did);
      await apexCgiPost(`${outletName}_state=${stateNum}&noResponse=1`);
      return res.json({ ok: true });
    }

    const cache = loadProgCache();

    if (mode === 'auto') {
      let originalProg = cache[did];
      if (!originalProg) {
        const live = await apexFetch('GET', `/config/oconf/${did}`);
        const liveProgTrimmed = (live.prog || '').trim();
        if (liveProgTrimmed === 'Fallback OFF\nSet OFF' || liveProgTrimmed === 'Fallback ON\nSet ON') {
          console.log(`[oconf] cache miss for ${did} — leaving as Set OFF`);
        }
        return res.json({ ok: true, warning: 'Program cache empty — could not restore original.' });
      }
      console.log(`[oconf] restoring ${did} → original program`);
      const conf = await apexFetch('GET', `/config/oconf/${did}`);
      conf.prog = originalProg;
      const data = await apexFetch('PUT', `/config/oconf/${did}`, conf);
      delete cache[did];
      saveProgCache(cache);
      return res.json(data);
    }

    if (!cache[did]) {
      const conf = await apexFetch('GET', `/config/oconf/${did}`);
      const currentProg = (conf.prog || '').trim();
      if (currentProg !== 'Fallback OFF\nSet OFF' && currentProg !== 'Fallback ON\nSet ON') {
        cache[did] = conf.prog;
        saveProgCache(cache);
        console.log(`[oconf] cached program for ${did}`);
      }
    }

    const overrideProg = mode === 'on' ? 'Fallback ON\nSet ON\n' : 'Fallback OFF\nSet OFF\n';
    console.log(`[oconf] overriding ${did} → ${mode.toUpperCase()}`);
    const conf = await apexFetch('GET', `/config/oconf/${did}`);
    conf.prog = overrideProg;
    const data = await apexFetch('PUT', `/config/oconf/${did}`, conf);
    return res.json(data);

  } catch (e) { res.status(502).json({ error: e.message }); }
});

// ── Programs ──────────────────────────────────────────────────────────────────
app.get('/api/programs/:did', async (req, res) => {
  try {
    if (!firmwareMode) await detectFirmware();
    const path = firmwareMode === 'legacy' ? `/cgi-bin/status.json` : `/config/oconf/${req.params.did}`;
    res.json(await apexFetch('GET', path));
  } catch (e) { res.status(502).json({ error: e.message }); }
});

app.put('/api/programs/:did', async (req, res) => {
  try {
    if (!firmwareMode) await detectFirmware();
    if (firmwareMode === 'legacy') return res.status(400).json({ error: 'Program editing not supported on legacy firmware.' });
    res.json(await apexFetch('PUT', `/config/oconf/${req.params.did}`, req.body));
  } catch (e) { res.status(502).json({ error: e.message }); }
});

// ── Probe history (ilog sparkline) ────────────────────────────────────────────
app.get('/api/probe-history/:type', async (req, res) => {
  try {
    if (!firmwareMode) await detectFirmware();
    const data    = await apexFetch('GET', `/ilog`);
    const records = data.ilog && data.ilog.record;
    if (!records || !records.length) return res.json([]);

    const type   = req.params.type.toLowerCase();
    const points = [];
    for (const rec of records) {
      const field = rec.data.find(f =>
        (f.type || '').toLowerCase() === type || (f.name || '').toLowerCase() === type
      );
      if (field) points.push(parseFloat(field.value));
    }
    const MAX = 60;
    const sampled = points.length <= MAX ? points : points.filter((_, i) => i % Math.ceil(points.length / MAX) === 0);
    res.json(sampled);
  } catch (e) { res.status(502).json({ error: e.message }); }
});

// ── Outlet runtime history ────────────────────────────────────────────────────
app.get('/api/history/:outletName', async (req, res) => {
  try {
    await updateOutletHistory();
    const history = loadHistory();
    const name    = req.params.outletName;
    const days    = [];
    for (let i = 6; i >= 0; i--) {
      const d  = new Date();
      d.setDate(d.getDate() - i);
      const dk    = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString('en-US', { weekday:'short', month:'numeric', day:'numeric' });
      days.push({ date: dk, label, minutes: (history[dk] && history[dk][name]) || 0 });
    }
    res.json(days);
  } catch (e) { res.status(502).json({ error: e.message }); }
});

// ── Firmware info ─────────────────────────────────────────────────────────────
app.get('/api/firmware', async (_req, res) => {
  try {
    if (!firmwareMode) await detectFirmware();
    res.json({ mode: firmwareMode });
  } catch (e) { res.status(502).json({ error: e.message }); }
});

// ── Debug ─────────────────────────────────────────────────────────────────────
app.get('/api/debug', async (_req, res) => {
  try {
    if (!firmwareMode) await detectFirmware();
    const path = firmwareMode === 'legacy' ? `/cgi-bin/status.json` : `/status?_=${Date.now()}`;
    const data = await apexFetch('GET', path);
    const summary = {};
    for (const [k, v] of Object.entries(data)) {
      if (Array.isArray(v)) summary[k] = { length: v.length, first: v[0] };
      else if (typeof v === 'object' && v) summary[k] = v;
      else summary[k] = v;
    }
    res.json(summary);
  } catch (e) { res.status(502).json({ error: e.message }); }
});

// ── AI — Insight card ─────────────────────────────────────────────────────────
app.post('/api/ai/insight', async (_req, res) => {
  try {
    const { anthropicApiKey } = loadSettings();
    if (!anthropicApiKey) return res.status(400).json({ error: 'Anthropic API key not set — add it in Settings.' });
    if (!firmwareMode) await detectFirmware();

    const ctx = await buildTankContext();
    const { default: Anthropic } = await import('@anthropic-ai/sdk');
    const client = new Anthropic({ apiKey: anthropicApiKey });

    const message = await client.messages.create({
      model:      'claude-haiku-4-5-20251001',
      max_tokens: 300,
      system:     REEF_SYSTEM_PROMPT,
      messages: [{
        role:    'user',
        content: `Analyze my reef tank. Return ONLY a valid JSON array of 2-3 concise insight strings. No extra text, no markdown, just the JSON array.

Example: ["Temp stable at 77.3°F", "pH at 8.36 — within range", "Kalk ran 360 min today — monitor pH trend"]

Live tank data:
${JSON.stringify(ctx, null, 2)}`,
      }],
    });

    const raw = message.content[0].text.trim();
    let insights;
    try {
      // Strip any markdown code fences if Claude added them
      const cleaned = raw.replace(/^```json?\s*/i, '').replace(/\s*```$/, '').trim();
      insights = JSON.parse(cleaned);
      if (!Array.isArray(insights)) throw new Error();
    } catch {
      insights = raw.split('\n').filter(l => l.trim().length > 0).slice(0, 3);
    }

    res.json({ insights });
  } catch (e) {
    console.error('[ai/insight]', e.message);
    res.status(502).json({ error: e.message });
  }
});

// ── AI — Chat ─────────────────────────────────────────────────────────────────
// Body: { messages: [{role:'user'|'assistant', content:string}] }
app.post('/api/ai/chat', async (req, res) => {
  try {
    const { anthropicApiKey } = loadSettings();
    if (!anthropicApiKey) return res.status(400).json({ error: 'Anthropic API key not set — add it in Settings.' });

    const incoming = req.body.messages;
    if (!Array.isArray(incoming) || !incoming.length)
      return res.status(400).json({ error: 'messages array required' });

    if (!firmwareMode) await detectFirmware();
    const ctx = await buildTankContext();

    // Inject fresh tank context into the first user message
    const messages = incoming.map((m, i) => {
      if (i === 0 && m.role === 'user') {
        return {
          role:    'user',
          content: `[Live tank data — ${ctx.timestamp}]\n${JSON.stringify(ctx, null, 2)}\n\n---\n${m.content}`,
        };
      }
      return m;
    });

    const { default: Anthropic } = await import('@anthropic-ai/sdk');
    const client = new Anthropic({ apiKey: anthropicApiKey });

    const message = await client.messages.create({
      model:      'claude-haiku-4-5-20251001',
      max_tokens: 600,
      system:     REEF_SYSTEM_PROMPT,
      messages,
    });

    res.json({ reply: message.content[0].text });
  } catch (e) {
    console.error('[ai/chat]', e.message);
    res.status(502).json({ error: e.message });
  }
});

// ── Water quality — Load / Save ───────────────────────────────────────────────
app.get('/api/water-quality', (_req, res) => {
  const records = loadWaterQuality();
  records.sort((a, b) => b.date.localeCompare(a.date));
  res.json(records);
});

app.post('/api/water-quality', (req, res) => {
  const { date, type, source, params, notes } = req.body;
  if (!date || !type) return res.status(400).json({ error: 'date and type are required' });
  const records = loadWaterQuality();
  const entry = {
    id:     Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    date,
    type,   // 'manual' | 'icp'
    source: source || '',
    params: params || {},
    notes:  notes  || '',
  };
  records.push(entry);
  saveWaterQuality(records);
  res.json(entry);
});

app.delete('/api/water-quality/:id', (req, res) => {
  let records = loadWaterQuality();
  const before = records.length;
  records = records.filter(r => r.id !== req.params.id);
  if (records.length === before) return res.status(404).json({ error: 'Not found' });
  saveWaterQuality(records);
  res.json({ ok: true });
});

// ── Water quality — Compare (ICP vs Manual on same date) ─────────────────────
app.get('/api/water-quality/compare', (_req, res) => {
  const records = loadWaterQuality();
  // Group by date
  const byDate = {};
  for (const r of records) {
    if (!byDate[r.date]) byDate[r.date] = {};
    byDate[r.date][r.type] = r;
  }
  const comparisons = [];
  for (const [date, entries] of Object.entries(byDate)) {
    if (!entries.manual || !entries.icp) continue;
    const manual = entries.manual.params;
    const icp    = entries.icp.params;
    const allParams = [...new Set([...Object.keys(manual), ...Object.keys(icp)])];
    const paramErrors = allParams.map(param => {
      const mVal = parseFloat(manual[param]);
      const iVal = parseFloat(icp[param]);
      const error = (!isNaN(mVal) && !isNaN(iVal) && iVal !== 0)
        ? Math.abs(mVal - iVal) / Math.abs(iVal) * 100
        : null;
      return { param, manual: isNaN(mVal) ? null : mVal, icp: isNaN(iVal) ? null : iVal, errorPct: error !== null ? Math.round(error * 10) / 10 : null };
    });
    comparisons.push({ date, manualSource: entries.manual.source, icpSource: entries.icp.source, params: paramErrors });
  }
  comparisons.sort((a, b) => b.date.localeCompare(a.date));
  res.json(comparisons);
});

// ── Jebao devices (Gizwits LAN) ───────────────────────────────────────────────
app.get('/api/jebao/devices', (_req, res) => {
  res.json(jebao.snapshot());
});

app.post('/api/jebao/discover', async (_req, res) => {
  try {
    res.json(await jebao.discover());
  } catch (e) { res.status(502).json({ error: e.message }); }
});

app.post('/api/jebao/devices', (req, res) => {
  try {
    const { ip, productKey, name, uid } = req.body;
    res.json(jebao.addDevice({ ip, productKey, name, uid }));
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// Manual add for devices that never answer the broadcast scan.
app.post('/api/jebao/devices/by-ip', async (req, res) => {
  try {
    const { ip, name, productKey } = req.body;
    res.json(await jebao.addByIp(ip, { name, productKey }));
  } catch (e) { res.status(400).json({ error: e.message }); }
});

app.put('/api/jebao/devices/:id', (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ error: 'name is required' });
    res.json(jebao.renameDevice(req.params.id, name.trim()));
  } catch (e) { res.status(404).json({ error: e.message }); }
});

app.delete('/api/jebao/devices/:id', (req, res) => {
  try {
    jebao.removeDevice(req.params.id);
    res.json({ ok: true });
  } catch (e) { res.status(404).json({ error: e.message }); }
});

app.put('/api/jebao/devices/:id/control', async (req, res) => {
  try {
    const updates = req.body.updates;
    if (!updates || typeof updates !== 'object' || !Object.keys(updates).length)
      return res.status(400).json({ error: 'updates object required' });
    await jebao.setAttributes(req.params.id, updates);
    res.json({ ok: true });
  } catch (e) { res.status(502).json({ error: e.message }); }
});

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  🐠  Apex Dashboard → http://localhost:${PORT}\n`);
  setTimeout(updateOutletHistory, 5000);
  setInterval(updateOutletHistory, 30 * 60 * 1000);
  jebao.start();   // reconnect saved Jebao devices
});
