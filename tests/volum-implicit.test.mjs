// Test (2026-11-29): volumul implicit este moderat (<= 50), nicio redare nu pornește singură la încărcare
// și cursorul de volum se poate folosi de la tastatură. Rulare: node tests/volum-implicit.test.mjs (Playwright din /opt/node-tools, rețea blocată).
import {createRequire} from 'module';
import fs from 'fs';
import http from 'http';
import path from 'path';
import {fileURLToPath} from 'url';
const require = createRequire(process.env.PW_ROOT || '/opt/node-tools/package.json');
const {chromium} = require('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srv = http.createServer((req, res) => {
  let u = decodeURIComponent(req.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html';
  const f = path.join(ROOT, u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('no'); }
  res.writeHead(200, {'Content-Type': {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.webmanifest': 'application/manifest+json', '.png': 'image/png'}[path.extname(f)] || 'application/octet-stream'}); res.end(fs.readFileSync(f));
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
let ok = 0, bad = 0;
const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ' + n); } else { bad++; console.log('  FAIL ' + n + (x !== undefined ? ' :: ' + JSON.stringify(x) : '')); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined), args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required']});
const ctx = await b.newContext({viewport: {width: 1100, height: 900}, locale: 'ro-RO', serviceWorkers: 'block'});
await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
await ctx.addInitScript(() => {
  window.__ctxs = 0;
  const wrap = (n) => { const C = window[n]; if (!C) return; window[n] = function () { window.__ctxs++; return new (Function.prototype.bind.apply(C, [null].concat([].slice.call(arguments))))(); }; window[n].prototype = C.prototype; };
  wrap('AudioContext'); wrap('webkitAudioContext');
});
const p = await ctx.newPage();
const errs = []; p.on('pageerror', (e) => errs.push(e.message));
await p.goto('http://127.0.0.1:' + srv.address().port + '/');
await p.waitForTimeout(1500);
const s = await p.evaluate(() => { const e = document.getElementById('masterVolume'); return {v: +e.value, n: window.__ctxs}; });
t('volumul implicit <= 50', s.v <= 50, s.v);
t('niciun AudioContext creat la încărcare (fără redare automată)', s.n === 0, s.n);
await p.focus('#masterVolume');
await p.keyboard.press('ArrowRight');
const v2 = await p.evaluate(() => +document.getElementById('masterVolume').value);
t('cursorul de volum răspunde la tastatură', v2 !== s.v, v2);
t('fără erori JS', errs.length === 0, errs);
await b.close(); srv.close();
console.log(ok + ' ok, ' + bad + ' eșuate'); process.exit(bad ? 1 : 0);
