# Neptune Apex Self-Hosted Dashboard

Self-hosted web dashboard for the Neptune Apex reef controller.
Pure HTML/CSS/JS frontend + minimal Node.js proxy backend (solves CORS).

## Quick Start

```bash
cd apex-dashboard
npm install
npm start
```

Open **http://localhost:3000** → go to **Settings** → enter your Apex IP, username, and password → Save.

## Requirements

- Node.js **18 or newer** (uses built-in `fetch`)
- Neptune Apex running **Fusion firmware** (REST API at `/rest/`)

## Features

| Tab | What you can do |
|-----|-----------------|
| Overview | Live sensor readings (Temp, pH, ORP…) + outlet status at a glance |
| Outlets | Full OFF / AUTO / ON control for every outlet |
| Programs | Read, edit, and save outlet programs (Apex program syntax) |
| Settings | Set Apex IP, username, password + test connection |

## File Structure

```
apex-dashboard/
├── server.js          Node.js proxy + static file server
├── package.json
├── settings.json      Auto-created on first save (gitignored)
├── jebao/             Gizwits LAN protocol port for Jebao devices
│   ├── protocol.js    Packet framing + bit packing
│   ├── device.js      TCP connection, login, status, control
│   ├── discovery.js   UDP broadcast discovery
│   ├── manager.js     Device registry + UI snapshots
│   └── models/        Per-product-key device definitions (from jebao_aqua-homeassistant, MIT)
└── public/
    ├── index.html
    ├── styles.css
    └── app.js
```

## Apex API Compatibility

Targets **Neptune Apex Fusion firmware 5.x+** JSON REST API:

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/rest/status` | All sensors and outlet states |
| GET | `/rest/info` | System name and firmware version |
| PUT | `/rest/outlet/<did>` | Control outlet: `{"set":"off"\|"auto"\|"on"}` |
| GET | `/rest/progs/<did>` | Read outlet program |
| PUT | `/rest/progs/<did>` | Write outlet program |

Default credentials on most Apex units: username `admin`, password `1234`.

## Jebao Devices (Wavemakers, Return Pumps, Dosers, LED Lights)

The **Jebao** tab controls Wi-Fi Jebao/Jecod devices directly over your LAN — no cloud,
no Home Assistant. Devices must be set up once with the Jebao Aqua phone app (to join
your Wi-Fi), after which the dashboard talks to them locally via the Gizwits LAN protocol.

- **Scan Network** finds devices via UDP broadcast (port 12414) and lets you add them.
- Supported devices get switches, mode selectors, flow/speed sliders, and fault alerts.
- State updates are push-based over TCP (port 12416) — changes made in the app or by
  timers show up instantly.
- Added devices are saved in `settings.json` and reconnect automatically on restart.
- Jebao state is also included in the AI insight/chat context.

If a device shows as **Unsupported** during a scan, its product key isn't in the bundled
model definitions — report it to the upstream project (link below) and copy the new
`<product_key>.json` into `jebao/models/` once available.

Protocol implementation and device model definitions are ported from the excellent
[chrisc123/jebao_aqua-homeassistant](https://github.com/chrisc123/jebao_aqua-homeassistant)
Home Assistant integration (MIT licensed).

> ⚠️ Dosing pump support upstream is community-contributed beta. Double-check any doser
> channel switches do what you expect before trusting livestock to them.

## Polling

The dashboard polls `/rest/status` every **10 seconds** automatically.
Connection status and last-updated time are shown in the header.

## Run on a Pi / NAS

Same `npm start` command works on Linux ARM (Pi 4/5). Set port via environment variable:

```bash
PORT=8080 npm start
```

To run in the background:
```bash
nohup npm start &
```
Or use `pm2`:
```bash
npm install -g pm2
pm2 start server.js --name apex-dashboard
pm2 save
```
