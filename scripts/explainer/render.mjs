// Renderiza static/media/bem-explicado-{es,en}.mp4 desde scene.html.
// Uso: node scripts/explainer/render.mjs es [--stills 3,9,15]
// Necesita Google Chrome y ffmpeg instalados.
import { spawn, execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../..');
const lang = process.argv[2] ?? 'es';
const stills = process.argv[3] === '--stills' ? process.argv[4].split(',').map(Number) : null;
const outDir = process.argv[5] ?? join(root, 'static/media');
const FPS = 30, DUR = 46.5;
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const dir = mkdtempSync(join(tmpdir(), 'bem-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', pathToFileURL(join(here, 'scene.html')).href], { stdio: ['ignore', 'ignore', 'pipe'] });
const browserWs = await new Promise((ok) => { let b = ''; chrome.stderr.on('data', (d) => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); });
const port = new URL(browserWs).port;
let page;
while (!page) { page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((p) => p.url.includes('scene.html')); }
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const wait = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); wait.get(m.id)?.(m); wait.delete(m.id); };
const run = (expression) => new Promise((ok, no) => { const n = ++id; wait.set(n, (m) => m.result?.exceptionDetails ? no(new Error(JSON.stringify(m.result.exceptionDetails))) : ok(m.result.result.value)); ws.send(JSON.stringify({ id: n, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } })); });
await new Promise((r) => setTimeout(r, 1500));
const logo = 'data:image/png;base64,' + readFileSync(join(root, 'static/bem-logo.png')).toString('base64');
if (!(await run(`ready(${JSON.stringify(logo)})`))) throw new Error('Poppins no cargó');

if (stills) {
	for (const t of stills) writeFileSync(join(outDir, `still-${lang}-${t}.jpg`), Buffer.from(await run(`shot(${t},'${lang}')`), 'base64'));
} else {
	const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-r', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join(outDir, `bem-explicado-${lang}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
	for (let f = 0; f < FPS * DUR; f++) if (!ff.stdin.write(Buffer.from(await run(`shot(${f / FPS},'${lang}')`), 'base64'))) await new Promise((r) => ff.stdin.once('drain', r));
	ff.stdin.end(); await new Promise((r) => ff.on('close', r));
	writeFileSync(join(outDir, `bem-explicado-${lang}.jpg`), Buffer.from(await run(`shot(40.4,'${lang}')`), 'base64'));
}
ws.close(); chrome.kill();
// La música y los efectos se mezclan después: el render sale mudo.
if (!stills && !process.argv[5]) execFileSync('node', [join(here, 'sound.mjs'), lang], { stdio: 'inherit' });
