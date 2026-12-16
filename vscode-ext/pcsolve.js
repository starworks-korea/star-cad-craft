// Star CAD Craft — PC 해석 실행기 (대표님 12/16: 해석 솔버는 Rust, 포트란은 GitHub 라이브러리에만 두고 배포에 넣지 않음)
// 홈페이지의 Rust 솔버 femsolve.wasm 을 받아 두고(한 시간에 한 번 새 판 확인) Node 일꾼에서 풂. 설치할 실행 파일 없음, Win·Linux·ARM·맥 공통.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const https = require('https');
const crypto = require('crypto');

const home = () => path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), '.local', 'share'), 'StarCAD');
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex');
const readJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return null; } };

function get(url, onProg, hops = 0) {
  return new Promise((res, rej) => {
    https.get(url, { headers: { 'User-Agent': 'star-cad-craft-vscode' } }, r => {
      if ([301, 302, 303, 307, 308].includes(r.statusCode) && r.headers.location && hops < 8) { r.resume(); return res(get(new URL(r.headers.location, url).href, onProg, hops + 1)); }
      if (r.statusCode !== 200) { r.resume(); return rej(new Error('HTTP ' + r.statusCode + ' ' + url)); }
      const n = +r.headers['content-length'] || 0, parts = []; let got = 0;
      r.on('data', c => { parts.push(c); got += c.length; if (onProg && n) onProg(got / n); });
      r.on('end', () => res(Buffer.concat(parts))); r.on('error', rej);
    }).on('error', rej);
  });
}

// ── Rust 솔버(femsolve.wasm) — 대표님 12/16 12:50 "Rust 로, Linux·ARM 어디든" ──
// 홈페이지의 femsolve.wasm 을 받아(한 시간에 한 번 새 판 확인, 못 받으면 받아 둔 것) Node 일꾼에서 풂. 설치·배포할 실행 파일 없음.
const WASM_URL = 'https://starworks-korea.github.io/tools/cadpro/ext/fem/femsolve.wasm';
async function getWasm(say) {
  const d = path.join(home(), 'rust'), f = path.join(d, 'femsolve.wasm'), m = path.join(d, 'femsolve.json'); fs.mkdirSync(d, { recursive: true });
  const meta = readJson(m) || {}; const fresh = fs.existsSync(f) && Date.now() - (meta.checked || 0) < 3600e3;
  if (fresh) return f;
  try { const b = await get(WASM_URL + '?t=' + Date.now(), x => say(`Rust 솔버 받는 중 ${(x * 100).toFixed(0)} %`));
    if (b.length < 1000 || b.readUInt32LE(0) !== 0x6d736100) throw new Error('wasm 이 아님');
    fs.writeFileSync(f, b); fs.writeFileSync(m, JSON.stringify({ checked: Date.now(), sha256: sha256(b), size: b.length }));
  } catch (e) { if (!fs.existsSync(f)) throw new Error('Rust 솔버(femsolve.wasm)를 받지 못했습니다: ' + e.message); say('새 판 확인 실패 — 받아 둔 Rust 솔버로 풉니다'); }
  return f;
}
function runWasm(file, text) {
  const { Worker } = require('worker_threads');
  const code = `const { parentPort, workerData } = require('worker_threads'); (async () => { try {
    const { instance } = await WebAssembly.instantiate(require('fs').readFileSync(workerData.file), {}); const W = instance.exports;
    const enc = new TextEncoder().encode(workerData.text); const p = W.fs_alloc(enc.length); new Uint8Array(W.memory.buffer, p, enc.length).set(enc);
    const st = W.fs_solve(enc.length); const dec = new TextDecoder(); const rd = (pp, l) => dec.decode(new Uint8Array(W.memory.buffer, pp, l));
    if (st) return parentPort.postMessage({ err: rd(W.fs_err_ptr(), W.fs_err_len()) });
    parentPort.postMessage({ frd: rd(W.fs_frd_ptr(), W.fs_frd_len()), json: rd(W.fs_json_ptr(), W.fs_json_len()), mem: W.memory.buffer.byteLength });
  } catch (x) { parentPort.postMessage({ err: String((x && x.message) || x) }); } })();`;
  return new Promise(res => { const w = new Worker(code, { eval: true, workerData: { file, text } });
    w.once('message', m => { res(m); w.terminate(); }); w.once('error', e => res({ err: String(e.message || e) })); });
}
async function solveRust(inp, say) {
  const t0 = Date.now();
  try { const f = await getWasm(say); say('PC 에서 푸는 중 (Rust femsolve) …');
    const tk = setInterval(() => say(`PC 에서 푸는 중 (Rust) … ${((Date.now() - t0) / 1000).toFixed(0)} 초`), 1000);
    let r; try { r = await runWasm(f, inp.text); } finally { clearInterval(tk); }
    if (r.err) return { err: r.err };
    let J = {}; try { J = JSON.parse(r.json || '{}'); } catch (e) {} J.solver = 'femsolve (Rust)';
    return { frd: r.frd, json: JSON.stringify(J), ms: Date.now() - t0 };
  } catch (e) { return { err: String(e.message || e) }; }
}

// ── 네이티브(여러 코어) Rust 솔버: 홈페이지 목록(solvers.json)에 이 PC 종류 판이 있으면 받아 씀, 없으면 wasm ──
// 확장을 다시 올리지 않고도 새 솔버를 붙일 수 있게 목록이 모든 것을 정함 (대표님 12/16 "마켓에 올릴 일이 거의 없게").
// solvers.json 형식: { "femsolve": { "native": { "win32-x64": { "url": "…", "sha256": "…", "version": "…",
//   "args": ["{inp}", "{out}"], "frd": "result.frd", "json": "result.json" }, "linux-x64": {…}, "linux-arm64": {…}, "darwin-arm64": {…} } } }
const LIST_URL = 'https://starworks-korea.github.io/tools/cadpro/ext/fem/solvers.json';
async function nativeFor(say) {
  const key = process.platform + '-' + process.arch, d = path.join(home(), 'rust');
  let L = null; try { L = JSON.parse((await get(LIST_URL + '?t=' + Date.now())).toString()); } catch (e) { return null; }
  const w = L && L.femsolve && L.femsolve.native && L.femsolve.native[key]; if (!w || !w.url) return null;
  const nd = path.join(d, 'native', key, String(w.version || 'x')); const exe = path.join(nd, path.basename(new URL(w.url, LIST_URL).pathname));
  if (!fs.existsSync(exe)) { fs.mkdirSync(nd, { recursive: true });
    const b = await get(new URL(w.url, LIST_URL).href, x => say(`Rust 솔버(${key}) 받는 중 ${(x * 100).toFixed(0)} % — 한 번만`));
    if (w.sha256 && sha256(b) !== w.sha256) throw new Error('받은 솔버 확인(SHA-256)이 맞지 않아 쓰지 않습니다');
    fs.writeFileSync(exe, b); if (process.platform !== 'win32') fs.chmodSync(exe, 0o755); }
  return Object.assign({ exe }, w);
}
async function runNative(w, inp, say) {
  const cp = require('child_process'), t0 = Date.now();
  const job = path.join(home(), 'jobs', new Date().toISOString().replace(/[:.]/g, '-')); const fin = path.join(job, 'model.inp'), od = path.join(job, 'out');
  fs.mkdirSync(od, { recursive: true }); fs.writeFileSync(fin, inp.text);
  const args = (w.args || ['{inp}', '{out}']).map(a => a.replace('{inp}', fin).replace('{out}', od));
  const log = await new Promise((res, rej) => { const p = cp.spawn(w.exe, args, { cwd: job, windowsHide: true }); let t = '';
    const tk = setInterval(() => say(`PC 에서 푸는 중 (Rust, 여러 코어) … ${((Date.now() - t0) / 1000).toFixed(0)} 초`), 1000);
    p.stdout.on('data', c => { t += c; }); p.stderr.on('data', c => { t += c; });
    p.on('error', e => { clearInterval(tk); rej(e); }); p.on('close', c => { clearInterval(tk); fs.writeFileSync(path.join(job, 'log.txt'), t); c === 0 ? res(t) : rej(new Error(`솔버가 코드 ${c} 로 끝났습니다: ` + t.slice(-400))); }); });
  const fr = path.join(od, w.frd || 'result.frd'), js = path.join(od, w.json || 'result.json');
  if (!fs.existsSync(fr)) throw new Error('결과(.frd)가 없습니다. 기록: ' + path.join(job, 'log.txt'));
  let J = readJson(js) || {}; J.solver = 'femsolve native ' + (w.version || ''); J.job = job;
  return { frd: fs.readFileSync(fr, 'utf8'), json: JSON.stringify(J), ms: Date.now() - t0 };
}

// 풀기: inp = {name, text} → {frd, json, ms} 또는 {err}. 네이티브가 있으면 그것, 없거나 실패하면 wasm
async function solve(inp, opt) {
  const say = (opt && opt.say) || (() => {});
  try { const w = await nativeFor(say); if (w) return await runNative(w, inp, say); }
  catch (e) { say('네이티브 솔버를 못 써서 wasm 으로 풉니다: ' + String(e.message || e).slice(0, 120)); }
  return solveRust(inp, say);
}

module.exports = { solve, solveRust, getWasm, nativeFor, runNative, home, LIST_URL };
