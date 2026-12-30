// Headless Chrome QA capture via raw CDP (no extra dependencies).
// Usage: node --experimental-websocket .freebuff/cdp-shoot.mjs <name> <width> <height> <url> [scrollSteps]
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [, , name, widthArg, heightArg, url, stepsArg] = process.argv;
const width = Number(widthArg);
const height = Number(heightArg);
const steps = stepsArg ? Number(stepsArg) : 0;
const port = 9333 + Math.floor(Math.random() * 400);
const profile = mkdtempSync(join(tmpdir(), 'ror-cdp-'));
const outDir = join(process.cwd(), '.freebuff', 'shots');
mkdirSync(outDir, { recursive: true });
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const chrome = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--no-first-run',
  '--no-default-browser-check',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  `--window-size=${width},${height}`,
  'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getWsUrl() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  throw new Error('Chrome did not start');
}

const ws = new WebSocket(await getWsUrl());
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve);
  ws.addEventListener('error', reject);
});

let msgId = 0;
const pending = new Map();
const events = [];
ws.addEventListener('message', (ev) => {
  const data = JSON.parse(ev.data);
  if (data.id && pending.has(data.id)) {
    const { resolve, reject } = pending.get(data.id);
    pending.delete(data.id);
    data.error ? reject(new Error(JSON.stringify(data.error))) : resolve(data.result);
  } else if (data.method) {
    events.push(data);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++msgId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });

const evaluate = async (expression) => {
  const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  return res.result?.value;
};

await send('Page.enable');
await send('Runtime.enable');
await send('Network.enable');
await send('Log.enable');
await send('Emulation.setDeviceMetricsOverride', {
  width,
  height,
  deviceScaleFactor: 1,
  mobile: width < 600,
});
if (process.env.REDUCED) {
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  });
}

const loadPromise = new Promise((resolve) => {
  const timer = setInterval(() => {
    if (events.some((e) => e.method === 'Page.loadEventFired')) {
      clearInterval(timer);
      resolve();
    }
  }, 100);
});
await send('Page.navigate', { url });
await loadPromise;
await sleep(3200);

const shots = [];
async function shoot(fileName) {
  const res = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 });
  const file = join(outDir, fileName);
  writeFileSync(file, Buffer.from(res.data, 'base64'));
  shots.push(fileName);
}

await shoot(`${name}-00-top.jpg`);

const metrics = await evaluate(`(() => {
  const imgs = [...document.images].map(i => ({ src: i.getAttribute('src'), ok: i.complete && i.naturalWidth > 0 }));
  const links = [...document.querySelectorAll('main a')].map(a => ({ text: a.textContent.trim().replace(/\\s+/g, ' ').slice(0, 48), href: a.getAttribute('href') }));
  const disabled = [...document.querySelectorAll('main button[disabled]')].map(b => b.textContent.trim().replace(/\\s+/g, ' '));
  return JSON.stringify({
    title: document.title,
    h1: document.querySelector('h1')?.textContent?.trim().slice(0, 80),
    scrollH: document.documentElement.scrollHeight,
    docW: document.documentElement.scrollWidth,
    innerW: window.innerWidth,
    imgs, disabled,
    links,
  });
})()`);
console.log('METRICS ' + metrics);

if (steps > 0) {
  const scrollH = JSON.parse(metrics).scrollH;
  for (let i = 1; i <= steps; i++) {
    const y = Math.round(((scrollH - height) * i) / steps);
    await evaluate(`window.scrollTo(0, ${y})`);
    await sleep(1700);
    await shoot(`${name}-${String(i).padStart(2, '0')}-y${y}.jpg`);
  }
}

const errors = events
  .filter((e) => e.method === 'Runtime.exceptionThrown' || e.method === 'Log.entryAdded' || (e.method === 'Runtime.consoleAPICalled' && e.params.type === 'error') || e.method === 'Network.loadingFailed')
  .map((e) => JSON.stringify(e.params).slice(0, 300));
console.log('ERRORS ' + JSON.stringify(errors));
console.log('SHOTS ' + JSON.stringify(shots));

ws.close();
chrome.kill();
await sleep(400);
try { rmSync(profile, { recursive: true, force: true }); } catch {}
process.exit(0);
