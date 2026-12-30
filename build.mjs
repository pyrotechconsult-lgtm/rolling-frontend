// Bundles the desk into dist/. API_BASE_URL is public and is baked in at build time.
import { build } from 'esbuild';
import { cp, mkdir, rm, readFile, writeFile } from 'node:fs/promises';
const api = (process.env.API_BASE_URL || 'http://localhost:8000').replace(/\/+$/, '');
let u; try { u = new URL(api); } catch { throw new Error('API_BASE_URL must be a full origin such as https://rolling-backend.onrender.com'); }
if (u.pathname !== '/' || u.search) throw new Error('API_BASE_URL must be an origin without a path');
const local = ['localhost', '127.0.0.1'].includes(u.hostname);
if (process.env.RENDER && (local || u.protocol !== 'https:')) throw new Error('Set API_BASE_URL to the HTTPS backend origin before a hosted build');
await rm('dist', { recursive: true, force: true }); await mkdir('dist', { recursive: true });
await build({ entryPoints: { app: 'public/app.js', style: 'public/style.css' }, bundle: true, minify: true, format: 'esm', splitting: true, target: 'es2022', outdir: 'dist', loader: { '.woff2': 'file', '.woff': 'file' }, assetNames: 'assets/[name]-[hash]', chunkNames: 'assets/[name]-[hash]', define: { __API__: JSON.stringify(u.origin) }, legalComments: 'none' });
await writeFile('dist/index.html', (await readFile('public/index.html', 'utf8')).replaceAll('__API_ORIGIN__', u.origin));
await cp('public/icon.svg', 'dist/icon.svg'); await cp('public/theme.js', 'dist/theme.js'); await cp('public/samples', 'dist/samples', { recursive: true }); await mkdir('dist/licenses', { recursive: true });
await cp('node_modules/three/LICENSE', 'dist/licenses/three.txt'); await cp('node_modules/@fontsource/barlow/LICENSE', 'dist/licenses/barlow.txt');
console.log('dist ready, API', u.origin);
