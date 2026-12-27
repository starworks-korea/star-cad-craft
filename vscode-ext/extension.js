// Star CAD Craft — VS Code 확장 (코드 모델링)
// .swcad 파일을 저장하면(사람이든 Claude Code·Codex·Gemini CLI 든) 옆 3D 창의 스타 CAD 크래프트(웹, Rust/WASM 엔진)가 처음부터 다시 그린다.
// 결과는 <이름>.result.json · <이름>.png 로 파일 옆에 쓰고, 틀린 줄은 편집기에 빨간 밑줄(진단)로 보인다.
// AI 안내서(명령·문법·설계 지침)는 CAD 가 만든 글을 받아 SWCAD_GUIDE.md·SWCAD_RULES.md·CLAUDE.md·AGENTS.md·GEMINI.md 에 쓴다 → AI 가 처음 열 때 스스로 읽음.
// 계산은 모두 CAD(Rust WASM) 안. 이 파일은 VS Code 와 CAD 를 잇는 얇은 껍질이다(확장은 JS 만 허용).
'use strict';
const vscode = require('vscode');
const path = require('path');

const MARK_A = '<!-- STAR-CAD-CRAFT GUIDE START (written by the CAD; edits inside are replaced) -->';
const MARK_B = '<!-- STAR-CAD-CRAFT GUIDE END -->';
const KO = () => /^ko/i.test(vscode.env.language || '');
const L = (k, e) => (KO() ? k : e);
const EXAMPLE = `# Star CAD Craft 코드 모델 (.swcad) — 저장하면 3D 가 바로 다시 그려집니다. Save and the 3D view redraws.
# 빈 모델입니다. 아래에 명령을 쓰거나 AI 에게 "…를 그려 줘"라고 하세요. Empty model: write commands below or ask the AI.
# 3D 는 Product(조립) 안의 Part 로 그려집니다. Drawn as a Part inside a Product.
# 문법: 한 줄에 명령 하나 + let 변수, {식}, for/repeat … end. 명령 목록: SWCAD_GUIDE.md
# 예 (앞의 # 를 지우면 그려짐) / example (remove the leading #):
# let W = 80
# sketch xy
# rect 0,0 {W},40
# pad length:10
# fillet r:2
`;

let CTX = null, panel = null, ready = false, current = null, seq = 0, pending = null, timer = null, guideFolders = new Set(), lastSent = null, lastTail = null, forceNext = false, autoPicked = false;
let diag, status, out;
const enc = s => new TextEncoder().encode(s);
const cfg = () => vscode.workspace.getConfiguration('starCadCraft');
const isSw = u => u && /\.swcad$/i.test(u.fsPath || u.path || '');

function activate(ctx) {
  CTX = ctx;
  diag = vscode.languages.createDiagnosticCollection('swcad');
  out = vscode.window.createOutputChannel('Star CAD Craft');
  status = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 50);
  status.command = 'starCadCraft.open'; status.text = '$(symbol-structure) Star CAD'; status.tooltip = L('스타 CAD 크래프트 3D 화면 열기', 'Open the Star CAD Craft 3D view'); status.show();
  ctx.subscriptions.push(diag, out, status,
    vscode.commands.registerCommand('starCadCraft.open', () => openPanel(ctx)),
    vscode.commands.registerCommand('starCadCraft.run', () => { const e = vscode.window.activeTextEditor; if (e && isSw(e.document.uri)) { current = e.document.uri; } openPanel(ctx); schedule(0, true); }),
    vscode.commands.registerCommand('starCadCraft.newModel', newModel),
    vscode.commands.registerCommand('starCadCraft.guides', () => { guideFolders.clear(); askGuide(); }),
    vscode.workspace.onDidSaveTextDocument(d => { if (isSw(d.uri)) { current = d.uri; wake(); schedule(150); } }),
    vscode.window.onDidChangeActiveTextEditor(e => { if (e && isSw(e.document.uri) && (!current || current.toString() !== e.document.uri.toString())) { current = e.document.uri; if (panel) schedule(150); } }));
  // AI 도구가 디스크에 직접 쓴 변경(편집기를 안 거침)도 잡는다
  const w = vscode.workspace.createFileSystemWatcher('**/*.swcad');
  const onDisk = u => { if (/\.result\.json$/i.test(u.fsPath) || /backup|\.bak/i.test(path.basename(u.fsPath))) return; current = u; autoPicked = false; wake(); schedule(250); };   // 12/16 대표님: 새 일은 새 파일 — 마지막으로 저장된 .swcad 를 3D 창이 따라감
  w.onDidChange(onDisk); w.onDidCreate(onDisk); ctx.subscriptions.push(w);
  const e = vscode.window.activeTextEditor; if (e && isSw(e.document.uri)) current = e.document.uri;
  // 켜질 때: 안내서를 새 판으로, .swcad 가 있는 폴더면 3D 창도 바로(대표님 "화면이 안 보인다")
  guidesAtStart().then(async () => {
    if (cfg().get('autoOpen') === false) return;
    if (current) { openPanel(ctx); return; }
    if (await hasModels()) openPanel(ctx);   // 옛 파일은 고르지 않음: 빈 모델로 3D 창만 열고, 새 .swcad 를 저장하면 그 파일을 그림
  });
}

async function showCode() {
  // 3D 화면을 열 때 코드 편집기를 왼쪽(1번 칸)에 함께 열어 둔다(12/16 대표님 "명령이 안 보인다")
  if (!current) return;
  const vis = vscode.window.visibleTextEditors.some(e => e.document.uri.toString() === current.toString());
  if (!vis) { try { await vscode.window.showTextDocument(current, { viewColumn: vscode.ViewColumn.One, preserveFocus: true, preview: false }); } catch (e) {} }
}
// 12/16 대표님: "처음 열면 예전 로봇 파일을 열고 시작한다 — 새 파일·새 폴더에서 시작" → 옛 파일을 고르지 않는다(빈 모델로 시작)
async function findModel() { if (current) return; }
async function hasModels() { try { return (await vscode.workspace.findFiles('**/*.swcad', '**/node_modules/**', 1)).length > 0; } catch (e) { return false; } }
async function openPanel(ctx) {
  { const e = vscode.window.activeTextEditor; if (e && isSw(e.document.uri)) { current = e.document.uri; autoPicked = false; } }
  await findModel(); await showCode(); suggestAI(ctx);
  if (panel) { panel.reveal(vscode.ViewColumn.Two, true); return; }
  panel = vscode.window.createWebviewPanel('starCadCraft', L('스타 CAD 3D', 'Star CAD 3D'), { viewColumn: vscode.ViewColumn.Two, preserveFocus: true },
    { enableScripts: true, retainContextWhenHidden: true });
  panel.iconPath = vscode.Uri.joinPath(ctx.extensionUri, 'media', 'icon.png');
  ready = false;
  panel.webview.html = html(panel.webview);
  panel.onDidDispose(() => { panel = null; ready = false; }, null, ctx.subscriptions);
  panel.webview.onDidReceiveMessage(onMsg, null, ctx.subscriptions);
}

function html(wv) {
  const nonce = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  let u = String(cfg().get('url') || 'https://starworks-korea.github.io/tools/cadpro/index.html');
  u += (u.includes('?') ? '&' : '?') + 'source=vscode';
  const origin = (() => { try { return new URL(u).origin; } catch (e) { return 'https:'; } })();
  return `<!doctype html><html><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; frame-src ${origin} https: http://localhost:* http://127.0.0.1:*; style-src 'unsafe-inline'; script-src 'nonce-${nonce}';">
<style>html,body{margin:0;padding:0;height:100%;overflow:hidden;background:#fff}iframe{border:0;width:100%;height:100%}#wait{position:absolute;left:12px;top:10px;font:13px sans-serif;color:#475569}</style></head>
<body><div id="wait">Star CAD Craft — loading the CAD engine…</div>
<iframe id="cad" src="${u.replace(/"/g, '&quot;')}" allow="clipboard-read; clipboard-write; fullscreen; cross-origin-isolated"></iframe>
<script nonce="${nonce}">
const vs = acquireVsCodeApi(), cad = document.getElementById('cad');
addEventListener('message', e => {
  const d = e.data;
  if (e.source === cad.contentWindow) { if (d && d.sw === 'swcad') { if (d.op === 'ready') document.getElementById('wait').remove(); vs.postMessage(d); } return; }
  if (d && d.sw === 'swcad') cad.contentWindow.postMessage(d, '*');   // 확장 → CAD
});
</script></body></html>`;
}

function post(m) { if (panel) panel.webview.postMessage(Object.assign({ sw: 'swcad' }, m)); }
// 12/16 대표님: AI 가 .swcad 를 저장했는데 3D 창이 닫혀 있어 결과를 기다리며 멈춤 → 저장되면 3D 창을 스스로 열고, 결과 파일에 "실행 중"을 바로 적어 AI 가 무엇을 기다리는지 알게
function wake() {
  if (current) writeStatus(current, panel && ready ? 'running' : 'opening');
  if (!panel && cfg().get('autoOpen') !== false && CTX) openPanel(CTX);
}
async function writeStatus(uri, st) {
  if (!cfg().get('writeResults')) return;
  const base = uri.fsPath.replace(/\.swcad$/i, '');
  const r = { status: st, file: path.basename(uri.fsPath), at: new Date().toISOString(), note: st === 'opening' ? 'The Star CAD 3D view is opening (about 5-20 s the first time). This file is replaced with the real result when the run ends — check "status" again.' : 'Running. This file is replaced with the real result (status "done") when the run ends.' };
  try { await vscode.workspace.fs.writeFile(vscode.Uri.file(base + '.result.json'), enc(JSON.stringify(r, null, 2))); } catch (e) {}
}
function schedule(ms, force) { clearTimeout(timer); if (force) forceNext = true; timer = setTimeout(() => { const f = forceNext; forceNext = false; runCurrent(f); }, ms); }

async function runCurrent(force) {
  if (!panel || !ready || !current) return;
  let text;
  try { text = new TextDecoder().decode(await vscode.workspace.fs.readFile(current)); } catch (e) { return; }
  // CAD 가 화면 작업을 적어 넣고 저장한 것이면 이미 화면과 같으니 다시 그리지 않음
  if (!force && lastSent && lastSent.uri === current.toString() && lastSent.text === text) return;
  lastSent = { uri: current.toString(), text };
  autoPicked = false;
  pending = { uri: current, seq: ++seq, t0: Date.now() };
  // 안전장치(12/16): CAD 가 답을 안 주면(확인 창 대기·멈춤) 결과 파일에 timeout 을 적어 AI·사람이 기다리기만 하지 않게
  { const my = pending.seq, lim = Math.max(30, +cfg().get('runTimeout') || 300) * 1000;
    setTimeout(async () => { if (!pending || pending.seq !== my) return; const u = pending.uri; pending = null; lastSent = null;
      status.text = L('$(warning) Star CAD 응답 없음', '$(warning) Star CAD no answer'); status.tooltip = L('3D 창이 답하지 않습니다. 3D 창에 확인 창이 떠 있는지 보고, 창을 닫았다 다시 여십시오.', 'The 3D view did not answer. Check for a dialog in the 3D view, or close and reopen it.');
      if (cfg().get('writeResults')) { const r = { status: 'timeout', file: path.basename(u.fsPath), at: new Date().toISOString(), note: 'No answer from the Star CAD 3D view within ' + lim / 1000 + ' s. Ask the user to look for a dialog in the 3D view or to close and reopen it (command "Star CAD Craft: Open 3D View"), then save the file again. Do not wait longer.' };
        try { await vscode.workspace.fs.writeFile(vscode.Uri.file(u.fsPath.replace(/\.swcad$/i, '') + '.result.json'), enc(JSON.stringify(r, null, 2))); } catch (e) {} }
      out.appendLine(new Date().toLocaleTimeString() + ' ' + path.basename(u.fsPath) + ' TIMEOUT'); }, lim); }
  status.text = '$(sync~spin) Star CAD'; status.tooltip = 'Running ' + path.basename(current.fsPath);
  post({ op: 'run', name: path.basename(current.fsPath), text, seq: pending.seq, force: !!force });   // 0.1.8: force = 처음부터(이 파일 실행 명령), 아니면 CAD 가 바뀐 줄부터 이어서
  askGuide();
}

function askGuide() {
  if (!cfg().get('writeGuides') || !ready) return;
  const dir = folderOf(current); if (!dir || guideFolders.has(dir.toString())) return;
  post({ op: 'guide' });
}
function folderOf(u) {
  if (u) return vscode.Uri.file(path.dirname(u.fsPath));
  const f = vscode.workspace.workspaceFolders; return f && f.length ? f[0].uri : null;
}

async function onMsg(m) {
  if (!m || m.sw !== 'swcad') return;
  if (m.op === 'ready') { ready = true; out.appendLine('CAD ready ' + (m.ver || '')); post({ op: 'caps', pcsolve: 1, save: 1 }); if (current && !autoPicked) schedule(0, true); else askGuide(); return; }
  if (m.op === 'guide') { await writeGuides(m.guide, m.rules); return; }
  if (m.op === 'copy') { try { await vscode.env.clipboard.writeText(String(m.text || '')); vscode.window.setStatusBarMessage(L('커맨드 터미널 글을 복사했습니다', 'Copied Command Terminal text'), 2500); } catch (e) {} return; }
  if (m.op === 'append') { await appendLines(m); return; }
  if (m.op === 'save') { await saveResult(m); return; }   // 0.1.8: 해석 결과·명령으로 저장한 파일 → .swcad 옆 <이름>_results/
  if (m.op === 'pcsolve') {   // CAD 해석 → PC 포트란 솔버 (없으면 한 번 설치) → 결과 .frd 를 CAD 로
    const id = m.id, say = t => { status.text = '$(sync~spin) ' + t; out.appendLine(t); post({ op: 'pcsolve-status', id, text: t }); };
    const r = await require('./pcsolve.js').solve({ name: m.name || 'model.inp', text: m.text || '' }, { say });
    status.text = r.err ? L('$(error) Star CAD 해석 실패', '$(error) Star CAD solve failed') : `$(check) Star CAD ${L('해석', 'solve')} ${((r.ms || 0) / 1000).toFixed(1)}s`;
    out.appendLine(r.err ? 'pcsolve ERR ' + r.err : `pcsolve OK ${r.job} ${((r.ms || 0) / 1000).toFixed(1)} s`);
    post({ op: 'pcsolve-result', id, frd: r.frd, json: r.json, err: r.err, ms: r.ms }); return;
  }
  if (m.op === 'result') {
    if (!pending || m.seq !== pending.seq) return;           // 더 새 실행이 이미 나감
    const uri = pending.uri, r = Object.assign({ status: 'done', file: path.basename(pending.uri.fsPath), at: new Date().toISOString() }, m.res || {}); pending = null;
    const base = uri.fsPath.replace(/\.swcad$/i, '');
    if (cfg().get('writeResults')) {
      try { await vscode.workspace.fs.writeFile(vscode.Uri.file(base + '.result.json'), enc(JSON.stringify(r, null, 2)));
        if (m.png && /^data:image\/png;base64,/.test(m.png)) await vscode.workspace.fs.writeFile(vscode.Uri.file(base + '.png'), Buffer.from(m.png.split(',')[1], 'base64'));
      } catch (e) { out.appendLine('result write failed: ' + e); }
    }
    if (r.kept) { status.text = L('$(info) Star CAD 화면 유지', '$(info) Star CAD kept'); status.tooltip = L('화면 작업을 지키려고 다시 그리지 않았습니다. 코드대로 그리려면 "이 파일 실행".', 'Kept the on-screen work (not redrawn). Run again to redraw from the code.'); lastSent = null; return; }
    const ds = [];
    if (!r.ok && r.error) {
      const ln = Math.max(0, (r.error.line || 1) - 1);
      let len = 200; try { const d = await vscode.workspace.openTextDocument(uri); if (ln < d.lineCount) len = d.lineAt(ln).text.length; } catch (e) {}
      const dg = new vscode.Diagnostic(new vscode.Range(ln, 0, ln, Math.max(1, len)), String(r.error.msg || 'error'), vscode.DiagnosticSeverity.Error); dg.source = 'Star CAD';
      ds.push(dg);
    }
    diag.set(uri, ds);
    const secs = ((r.ms || 0) / 1000).toFixed(1);
    status.text = r.ok ? `$(check) Star CAD ${secs}s` : `$(error) Star CAD line ${r.error && r.error.line}`;
    status.tooltip = r.ok ? `${path.basename(uri.fsPath)}: ${(r.lines || []).length} commands, ${secs} s` : `${path.basename(uri.fsPath)}: ${r.error && r.error.msg}`;
    out.appendLine(`${new Date().toLocaleTimeString()} ${path.basename(uri.fsPath)} ${r.ok ? 'OK' : 'ERR line ' + (r.error && r.error.line) + ': ' + (r.error && r.error.msg)} (${secs} s)`);
  }
}

// 0.1.8 (12/25 대표님 "결과를 텍스트 파일로 확인할 수 있게"): 웹뷰 틀 안 브라우저 내려받기는 ~/Downloads 로 가고 AI 가 찾기 어려움
// → CAD 가 보낸 파일을 지금 .swcad 와 같은 폴더의 <이름>_results/ 에 바로 쓰고 경로를 돌려줌(그 경로가 result.json → out 에 들어감)
async function saveResult(m) {
  const reply = o => post(Object.assign({ op: 'saved', id: m.id }, o));
  try {
    const safe = s => String(s || '').replace(/[\\/:*?"<>|]+/g, '_').replace(/^\.+/, '').slice(0, 160);
    const name = safe(m.name), dir = safe(m.dir) || 'results';
    if (!name) return reply({ err: 'no file name' });
    const base = current ? vscode.Uri.file(path.dirname(current.fsPath)) : folderOf(null);
    if (!base) return reply({ err: 'no folder open' });
    const d = vscode.Uri.joinPath(base, dir); await vscode.workspace.fs.createDirectory(d);
    const u = vscode.Uri.joinPath(d, name);
    await vscode.workspace.fs.writeFile(u, m.text != null ? enc(String(m.text)) : Buffer.from(String(m.b64 || ''), 'base64'));
    out.appendLine(`${new Date().toLocaleTimeString()} result file ${u.fsPath}`);
    reply({ path: u.fsPath });
  } catch (e) { reply({ err: String(e && e.message || e) }); }
}

// 화면 → 코드: CAD 에서 메뉴·단추·터미널로 한 작업을 지금 .swcad 끝에 붙이고 저장 (12/16 대표님 "양방향")
async function appendLines(m) {
  const uri = current; if (!uri || !Array.isArray(m.lines) || !m.lines.length) return;
  if (m.name && path.basename(uri.fsPath) !== m.name) return;
  try {
    const doc = await vscode.workspace.openTextDocument(uri);
    const txt = doc.getText();
    const same = lastTail && txt.trimEnd().endsWith(lastTail);
    const add = (txt && !txt.endsWith('\n') ? '\n' : '') + (same ? '' : (txt.trim() ? '\n' : '') + (m.head || '# -- on screen --') + '\n') + m.lines.join('\n') + '\n';
    const we = new vscode.WorkspaceEdit(); we.insert(uri, doc.positionAt(txt.length), add);
    if (!(await vscode.workspace.applyEdit(we))) return;
    lastTail = m.lines[m.lines.length - 1];
    lastSent = { uri: uri.toString(), text: doc.getText() };
    await doc.save();
    out.appendLine(`${new Date().toLocaleTimeString()} wrote ${m.lines.length} on-screen line(s) to ${path.basename(uri.fsPath)}`);
  } catch (e) { out.appendLine('append failed: ' + e); }
}

// AI 확장이 하나도 없으면 한 번 안내(쓰는 사람 각자의 계정으로). Copilot 은 있어도 Claude Code 를 권함.
let aiAsked = false;
function suggestAI(ctx) {
  if (aiAsked || !ctx) return; aiAsked = true;
  if (ctx.globalState.get('starCadCraft.aiHintOff')) return;
  const ids = ['anthropic.claude-code', 'openai.chatgpt', 'google.gemini-cli-vscode-ide-companion', 'google.geminicodeassist', 'saoudrizwan.claude-dev'];
  if (ids.some(i => vscode.extensions.getExtension(i))) return;
  const a = L('Claude Code 설치', 'Install Claude Code'), b = L('다시 묻지 않기', "Don't ask again");
  vscode.window.showInformationMessage(L('AI 에게 코드를 고치게 하려면 AI 확장이 필요합니다. Claude Code(각자의 Claude 계정)를 설치하면 같은 폴더의 CLAUDE.md 안내서를 스스로 읽습니다. Codex·Gemini 도 됩니다.',
    'To let an AI edit the code you need an AI extension. Claude Code (your own Claude account) reads CLAUDE.md in this folder on its own. Codex and Gemini work too.'), a, b).then(v => {
    if (v === a) vscode.commands.executeCommand('workbench.extensions.search', 'anthropic.claude-code');
    if (v === b) ctx.globalState.update('starCadCraft.aiHintOff', true);
  });
}

// 12/16 대표님 PC: 3D 창이 한 번도 안 열린 폴더는 옛 안내서가 남아 AI 가 fem 명령을 모르고 자체 솔버로 샘
// → 확장에 안내서 사본(media/guide.md·rules.md)을 넣어 켜질 때 바로 쓰고, VS Code 전용 머리말을 붙인다.
const VS_HEAD = `## You are in VS Code with the Star CAD Craft extension — read this first
- No folder connection is needed here (the "Connect Folder" line below is for the browser version). The extension links this folder to the CAD.
- Save a \`.swcad\` file and the extension opens the Star CAD 3D view by itself and re-runs the file. Then read \`<name>.result.json\`: "opening"/"running" → wait 3 s and read again; "done" → real result.
- If there is still no "done" after about 60 s, ask the user to click **Star CAD** in the status bar (bottom left) or run "Star CAD Craft: Open 3D View", then wait.
- **Do everything inside the .swcad with CAD commands** — modeling, assembly, analysis (\`fem …\`) and robot (\`robot …\`). The user wants to watch it happen in the 3D view. **Never write your own mesher or solver** (Fortran, Python, …) and never compute results outside the CAD.
- Analysis order in a file: model → \`fem add\` → \`fem material\` → \`fem size\` → \`fem mesh\` → \`fem fix\` → \`fem force\`/\`fem pressure\` → \`fem solve\` → \`fem result\`. Results come back in result.json → \`fem\` (max Mises / max displacement with node and x,y,z, ux/uy/uz ranges) and \`out\`; the files (summary.json, nodes.csv, .inp, .vtu, videos) are written to the folder \`<name>_results/\` next to the .swcad. Read them as text, or use \`result read <name>\`.
- Runs continue: if the lines that already ran are unchanged, only the new lines run (append new lines at the end; do not edit earlier lines). Only analysis lines changed → the model is kept and only the analysis re-runs. A \`#@full\` line or the command "Star CAD Craft: Run" redraws from the start.
`;
let BUNDLED = null;
async function bundled() {
  if (BUNDLED) return BUNDLED;
  const rd = async n => { try { return new TextDecoder().decode(await vscode.workspace.fs.readFile(vscode.Uri.joinPath(CTX.extensionUri, 'media', n))); } catch (e) { return ''; } };
  BUNDLED = { g: await rd("guide.md"), r: "" }; return BUNDLED;
}
async function guidesAtStart() {
  if (!cfg().get('writeGuides')) return;
  const b = await bundled(); if (!b.g) return;
  const dirs = new Map();
  for (const f of (vscode.workspace.workspaceFolders || [])) dirs.set(f.uri.toString(), f.uri);
  try { for (const u of await vscode.workspace.findFiles('**/*.swcad', '**/node_modules/**', 20)) { const d = vscode.Uri.file(path.dirname(u.fsPath)); dirs.set(d.toString(), d); } } catch (e) {}
  for (const d of dirs.values()) await writeGuides(b.g, b.r, d, true);
}

async function writeGuides(g, rules, dirIn, soft) {
  const dir = dirIn || folderOf(current); if (!dir || !g) return;
  if (!soft) guideFolders.add(dir.toString());
  g = g.replace(/\n## How you can drive it/, '\n' + VS_HEAD + '\n## How you can drive it');
  if (g.indexOf(VS_HEAD) < 0) g = VS_HEAD + '\n' + g;
  const f = n => vscode.Uri.joinPath(dir, n);
  const read = async n => { try { return new TextDecoder().decode(await vscode.workspace.fs.readFile(f(n))); } catch (e) { return ''; } };
  try {
    await vscode.workspace.fs.writeFile(f('SWCAD_GUIDE.md'), enc(g));
    if (rules) await vscode.workspace.fs.writeFile(f('SWCAD_RULES.md'), enc('# Starworks design rules (built into Star CAD Craft)\n\n' + rules));
    try { await vscode.workspace.fs.createDirectory(f('.github')); } catch (e) {}
    for (const [n, imp] of [['CLAUDE.md', '@SWCAD_RULES.md'], ['AGENTS.md', 'Also read SWCAD_RULES.md in this folder once.'], ['GEMINI.md', '@SWCAD_RULES.md'], ['.github/copilot-instructions.md', 'Also read SWCAD_RULES.md in the folder root once.']]) {
      const old = await read(n), block = MARK_A + '\n' + g + (rules ? '\n' + imp + '\n' : '') + MARK_B;
      const i = old.indexOf(MARK_A), j = old.indexOf(MARK_B);
      const nu = i >= 0 && j > i ? old.slice(0, i) + block + old.slice(j + MARK_B.length) : (old ? old.replace(/\s*$/, '\n\n') : '') + block + '\n';
      if (nu !== old) await vscode.workspace.fs.writeFile(f(n), enc(nu));
    }
    out.appendLine('AI guide files written in ' + dir.fsPath);
  } catch (e) { out.appendLine('guide write failed: ' + e); }
}

async function newModel() {
  const ws = vscode.workspace.workspaceFolders;
  if (!ws || !ws.length) { vscode.window.showWarningMessage(L('먼저 폴더를 여세요(File > Open Folder). 그다음 "Star CAD Craft: 새 모델 파일"을 실행하세요.', 'Open a folder first (File > Open Folder), then run "Star CAD Craft: New Model File".')); return; }
  let n = 'model.swcad', k = 1;
  for (;;) { try { await vscode.workspace.fs.stat(vscode.Uri.joinPath(ws[0].uri, n)); n = `model${++k}.swcad`; } catch (e) { break; } }
  const u = vscode.Uri.joinPath(ws[0].uri, n);
  await vscode.workspace.fs.writeFile(u, enc(EXAMPLE));
  await vscode.window.showTextDocument(u);
  current = u; await vscode.commands.executeCommand('starCadCraft.open'); schedule(300, true);
}

function deactivate() {}
module.exports = { activate, deactivate };
