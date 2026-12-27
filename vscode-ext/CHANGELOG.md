# Changelog
## 0.1.8
- Analysis results become files next to the model: after `fem solve` the CAD's summary (max displacement / stress with node and x,y,z), node table (CSV), solver input (.inp) and ParaView result (.vtu) are written to `<name>_results/` beside the .swcad, and `result.json` lists them (`out`). Files saved by commands (`fem vtu`, `fem video`, `export`) go there too instead of the Downloads folder. / 해석 결과(요약·절점 표·.inp·.vtu·영상)를 .swcad 옆 `<이름>_results/` 폴더에 바로 씁니다.
- Runs continue instead of restarting: the "Run this file" command still redraws from the start; saves let the CAD continue from the changed line. / 저장하면 바뀐 줄부터 이어서, "이 파일 실행"은 처음부터.

## 0.1.7
- Opening a folder no longer starts with an old model: the 3D view starts empty, and runs whichever .swcad is saved or written last (also files written by AI tools), so a new task can simply use a new file.
- Command Terminal text can be selected and copied (Copy button, Ctrl+C) inside VS Code.

## 0.1.6
- 해석을 내 PC 에서: CAD 의 `fem solve` 가 PC 에서 Rust 솔버(femsolve)로 풉니다. 솔버는 스타 CAD 크래프트 홈페이지에서 받아 두고(한 시간에 한 번 새 판 확인), Windows·Linux·ARM·맥 어디서나 같습니다. 브라우저 메모리 한계가 없습니다. / Solve on your PC with the Rust solver (femsolve), fetched from the Star CAD Craft site; same on Windows, Linux, ARM and Mac.

## 0.1.4
- AI 안내서(CLAUDE.md·AGENTS.md·GEMINI.md·SWCAD_GUIDE.md)를 확장이 켜질 때 바로 새 판으로 씁니다. 3D 창을 아직 안 연 폴더도 해석·로봇 명령이 안내됩니다. / Guide files are refreshed when the extension starts.
- .swcad 가 있는 폴더를 열면 3D 창이 바로 열립니다. / Opens the 3D view at start when the folder has a .swcad.
- 안내서에 VS Code 머리말: 폴더 연결 불필요, 3D 창이 안 열리면 사용자에게 Star CAD 를 눌러 달라고 할 것, 자체 솔버 금지. / VS Code header in the guide.

## 0.1.3
- Saving a .swcad (also when an AI agent writes it) opens the 3D view by itself; result.json says "opening"/"running" right away and "done" with the real result.
- New text commands in the CAD: `fem …` (mesh, fix, force, pressure, solve, result) and `robot …` (load, joints, goto, point, play).
## 0.1.2 (2026-12-16)
- Korean UI when VS Code is in Korean (commands, settings, messages). Opening the 3D view also opens the code editor on the left. The example file says it is an example. Models are drawn as a Part inside a Product (assembly) so FEM, robots, CAM and scans can follow in the same document. AI guide also goes to .github/copilot-instructions.md. If no AI extension is installed, a one-time hint offers Claude Code (your own account).
- Two-way: work done on the 3D screen (menus, buttons, Command Terminal) is appended to the open .swcad as lines. Work the code cannot rebuild (opened files, FEM, scan, robot) is written as a comment, and the CAD asks before redrawing over it.
- Works in Restricted Mode (untrusted folders) too.
## 0.1.0 (2026-12-15)
- First release: .swcad language (highlighting, comments), live 3D view beside the editor, rerun on save or on disk change by AI agents, result.json / png next to the file, error line as a red underline, AI guide files (CLAUDE.md / AGENTS.md / GEMINI.md).

## 0.1.5
- New Model File starts empty (the example is kept as comments). / 새 모델 파일은 빈 모델로 시작(예제는 주석).
- Opening the 3D view no longer redraws a .swcad that was only found in the folder; it runs the file you open or save. / 폴더에서 찾기만 한 파일은 3D 창을 열 때 그리지 않음.
- If the 3D view does not answer in 300 s (setting runTimeout), the result file gets status "timeout" so an AI does not wait forever. / 3D 창이 답하지 않으면 결과 파일에 timeout.
- Bundled AI guide updated (text commands first, run the example first, missing analysis features via starworks-cae-library).
