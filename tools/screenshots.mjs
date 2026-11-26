// Retakes screenshots/: real renders of app/ in headless Chrome, one per entry of shots.json, driven over the
// Chrome DevTools Protocol with Node's built-in fetch and WebSocket — nothing to install.
//
//   node tools/screenshots.mjs [path-to-chrome]        (or set CHROME)
//
// Every shot runs in a fresh browser context at the exact viewport listed (a narrow one is emulated as a touch
// phone) and in the colour scheme it asks for. A PNG larger than the gate's 256 KiB is captured again as JPEG.

import { spawn } from 'node:child_process';
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('..', import.meta.url));
const chrome = process.argv[2] || process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SITE = 8093;
const DEBUG = 9341;
const LIMIT = 250 * 1024;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const shots = JSON.parse(readFileSync(join(repo, 'shots.json'), 'utf8'));
const out = join(repo, 'screenshots');
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) rmSync(join(out, f));

const server = spawn(process.execPath, ['serve.ts', '--port', String(SITE)], { cwd: repo, stdio: 'ignore' });
const profile = join(tmpdir(), `atlas-shots-${Date.now()}`);
const browser = spawn(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
  `--remote-debugging-port=${DEBUG}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });

/** Minimal DevTools client over the browser's WebSocket: call(method, params, session) and once(event, session). */
async function devtools() {
  let version = null;
  for (let i = 0; i < 50 && !version; i++) {
    try { version = await (await fetch(`http://127.0.0.1:${DEBUG}/json/version`)).json(); } catch { await wait(200); }
  }
  if (!version) throw new Error('Chrome did not start its debugging endpoint');
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((ok, fail) => { ws.onopen = ok; ws.onerror = fail; });
  let n = 0;
  const calls = new Map();
  const listeners = [];
  ws.onmessage = ({ data }) => {
    const msg = JSON.parse(data);
    if (msg.id && calls.has(msg.id)) {
      const { ok, fail } = calls.get(msg.id);
      calls.delete(msg.id);
      if (msg.error) fail(new Error(msg.error.message)); else ok(msg.result);
    } else if (msg.method) {
      const i = listeners.findIndex((l) => l.method === msg.method && l.session === msg.sessionId);
      if (i >= 0) listeners.splice(i, 1)[0].ok(msg.params);
    }
  };
  return {
    call: (method, params = {}, session) => new Promise((ok, fail) => {
      const id = ++n;
      calls.set(id, { ok, fail });
      ws.send(JSON.stringify({ id, method, params, sessionId: session }));
    }),
    once: (method, session) => new Promise((ok) => listeners.push({ method, session, ok })),
    close: () => ws.close(),
  };
}

async function take(dt, shot) {
  const { browserContextId } = await dt.call('Target.createBrowserContext');
  const { targetId } = await dt.call('Target.createTarget', { url: 'about:blank', browserContextId });
  const { sessionId: s } = await dt.call('Target.attachToTarget', { targetId, flatten: true });
  const { width, height } = shot.viewport;
  const phone = width < 600;
  await dt.call('Page.enable', {}, s);
  await dt.call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: phone }, s);
  if (phone) await dt.call('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 }, s);
  await dt.call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: shot.dark ? 'dark' : 'light' }] }, s);
  const loaded = dt.once('Page.loadEventFired', s);
  await dt.call('Page.navigate', { url: `http://localhost:${SITE}/${shot.path}` }, s);
  await loaded;
  await wait(1200);
  let { data } = await dt.call('Page.captureScreenshot', { format: 'png' }, s);
  let name = shot.file;
  if (Buffer.byteLength(data, 'base64') > LIMIT) {
    ({ data } = await dt.call('Page.captureScreenshot', { format: 'jpeg', quality: 86 }, s));
    name = name.replace(/\.png$/i, '.jpg');
  }
  writeFileSync(join(out, name), Buffer.from(data, 'base64'));
  await dt.call('Target.disposeBrowserContext', { browserContextId });
  console.log(`${name.padEnd(26)} ${width}x${height}  ${Buffer.byteLength(data, 'base64')} bytes`);
}

try {
  await wait(800);
  const dt = await devtools();
  for (const shot of shots) await take(dt, shot);
  dt.close();
} finally {
  browser.kill();
  server.kill();
  await wait(500);
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
