// Headless check for the custom cursor: enables on fine pointer, reacts to links with labels.
// Usage: node --experimental-websocket .freebuff/cursor-check.mjs
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const url = process.argv[2] ?? 'http://127.0.0.1:5173/';
const port = 9333 + Math.floor(Math.random() * 400);
const profile = mkdtempSync(join(tmpdir(), 'ror-cursor-'));
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const chrome = spawn(
  chromePath,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    '--window-size=1440,900',
    'about:blank',
  ],
  { stdio: 'ignore' },
);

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
ws.addEventListener('message', (ev) => {
  const data = JSON.parse(ev.data);
  if (data.id && pending.has(data.id)) {
    const { resolve, reject } = pending.get(data.id);
    pending.delete(data.id);
    data.error ? reject(new Error(JSON.stringify(data.error))) : resolve(data.result);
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
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url });
await sleep(4000);

const state = async () =>
  JSON.parse(
    await evaluate(`JSON.stringify({
      fine: matchMedia('(pointer: fine)').matches,
      hasClass: document.documentElement.classList.contains('has-custom-cursor'),
      root: !!document.querySelector('[data-cursor-root]'),
      ringW: document.querySelector('[data-cursor-ring]')?.getBoundingClientRect().width ?? null,
      ringH: document.querySelector('[data-cursor-ring]')?.getBoundingClientRect().height ?? null,
      ringLabel: document.querySelector('[data-cursor-ring] span')?.textContent ?? null,
      ringOpacity: document.querySelector('[data-cursor-ring]') ? getComputedStyle(document.querySelector('[data-cursor-ring]')).opacity : null,
      dotOpacity: document.querySelector('[data-cursor-dot]') ? getComputedStyle(document.querySelector('[data-cursor-dot]')).opacity : null,
      bodyCursor: getComputedStyle(document.body).cursor,
      codeRail: !!document.querySelector('#code [role="region"]'),
    })`),
  );

const move = async (x, y) => {
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, pointerType: 'mouse' });
  await sleep(60);
};

const out = {};
out.initial = await state();

// Scroll a labelled People panel link into the center of the viewport, then hover it.
const rect = JSON.parse(
  await evaluate(`(() => {
    const el = document.querySelector('a[data-cursor-label="VIEW"]');
    if (!el) return 'null';
    el.scrollIntoView({ block: 'center' });
    return 'null';
  })()`),
);
void rect;
await sleep(1500);
const box = JSON.parse(
  await evaluate(`JSON.stringify((() => {
    const r = document.querySelector('a[data-cursor-label="VIEW"]').getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  })())`),
);
await move(box.x - 40, box.y - 20);
await move(box.x, box.y);
await sleep(700);
out.overPanel = await state();

// Hover a regular nav link (should grow the ring without a label).
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 630, y: 36, pointerType: 'mouse' });
await sleep(700);
out.overNav = await state();

// Move to empty background.
await move(14, 500);
await sleep(700);
out.overEmpty = await state();

// Turn reduced motion ON while the page is open: the cursor must unmount and
// the native cursor must come back.
await send('Emulation.setEmulatedMedia', {
  features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
});
await sleep(900);
out.afterReduceOn = await state();

// Turn reduced motion OFF again: the custom cursor should come back.
await send('Emulation.setEmulatedMedia', {
  features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
});
await sleep(900);
await move(700, 420);
await move(720, 440);
await sleep(400);
out.afterReduceOff = await state();

console.log(JSON.stringify(out, null, 2));

ws.close();
chrome.kill();
await sleep(400);
try {
  rmSync(profile, { recursive: true, force: true });
} catch {}
process.exit(0);
