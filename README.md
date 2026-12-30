# rolling-frontend

Operator and engineering desk for the rolling digital twin: HTML, CSS, JavaScript modules and Three.js. All engineering numbers come from the backend.

```bash
npm ci
API_BASE_URL=http://localhost:8000 npm run serve     # http://localhost:5173
# PowerShell: $env:API_BASE_URL="http://localhost:8000"; npm run serve
npm test                                             # after a build
npx playwright install chromium && npm run test:browser   # needs the backend and the desk running
```
Any static server works on `dist`, for example `python -m http.server 5173 -d dist`.

Render: Static Site, build `npm ci && npm run build`, publish `dist`, set `API_BASE_URL` to the backend HTTPS origin. The build stops if a hosted build would point at localhost. `API_BASE_URL` is public; put no secret here.

| File | Purpose |
|---|---|
| `public/app.js` | state, API client, navigation, strip ribbon |
| `public/screens.js` | the 15 screens |
| `public/flowsheet.js` | plant mimic, laid out from any flowsheet |
| `public/mill.js` | Three.js line and plant |
| `public/charts.js` | charts with table view and CSV |

Bundled: Three.js 0.188.0 (MIT), Barlow (OFL 1.1). Licences are copied to `dist/licenses`. Build tool: esbuild (MIT).
