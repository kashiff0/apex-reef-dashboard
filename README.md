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
