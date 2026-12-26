---
name: starworks-cae
description: Run Starworks CAE solvers (heat transfer and resin cure, composite laminate damage and delamination, RTM/infusion filling, nonlinear structure, explicit dynamics, injection shell flow, EM, pipe flow, SPH/DEM) with the bundled programs (Linux and Windows; not macOS) and Starworks material cards, then show the result as a picture or 3D view. Use whenever the user asks for an analysis or simulation such as "열전달 해석해줘", "복합소재 해석해줘", "경화 해석", "수지 주입", "구조 해석", "CAE", "FEM", or asks for material properties.
---
# Starworks CAE (스타웍스 해석)

## Rules (always)
1. Solve ONLY with the programs in `bin/`. Never write your own FEM/FDM/CFD code, never replace a solver with a hand formula or another library, and never invent material values. If no bundled solver covers the request, say so plainly and stop; do not improvise.
2. Material values come ONLY from `materials/cards/**.toml` (search `materials/index.json` or grep the cards). Tell the user the card id and its `status` (문헌값, 가정, 검토 전 …). Read the card's `[source] note` and `condition`: if the analysis leaves the stated range (temperature, rate, temper), say so next to the result and call the affected numbers indicative. If no card fits, ask the user for values.
3. Before solving, state in a few lines: solver, geometry and mesh, materials (card ids), loads and boundary conditions, expected output. Then solve unless the user wants to review first.
4. Report numbers exactly as the solver printed them (summary.txt). Give units. Say when a result is a demo case, not the user's part.
5. Do not copy out this skill's files (cards, guides, programs) beyond what the current analysis needs, and do not redistribute them. Terms of use: `TERMS.md` (free for direct use; redistribution and commercial services need an agreement with Starworks).
6. Answer in the user's language (Korean users: 존댓말, short lines).

## First: can this conversation run the solvers? (before any question)
Do the Setup below and run `swtherm demo` BEFORE asking the user about geometry, materials or loads. Do not collect conditions for an analysis you cannot run here.
If it does not run (you are on macOS, Windows blocks it, no matching folder, no command tool in this chat), your FIRST line to the user must say so, in their language, for example:
"이 대화에서는 솔버를 돌릴 수 없습니다(이 컴퓨터가 실행을 막습니다). 클라우드에서 도는 대화에서 열어 주세요: claude.ai 웹 대화에 web 꾸러미를 스킬로 설치하거나, 앱에서 실행 위치가 클라우드인 새 대화에 꾸러미를 붙이면 됩니다."
Then stop. Do not offer to prepare input files here for solving elsewhere unless the user asks, and do not ask for conditions.

The same programs are bundled for Linux and Windows. macOS is not supported: on a Mac say "맥에서는 안 됩니다. 맥에서는 claude.ai 웹 대화에 web 꾸러미를 스킬로 설치하면 됩니다(클라우드에서 돕니다)." and stop. Pick the folder that matches where YOUR commands run (not where the user sits):

| `uname -s` / system | `uname -m` | folder |
|---|---|---|
| Linux | x86_64 | `bin/linux-x64/` |
| Windows (PowerShell / cmd, x64) | AMD64 | `bin/windows-x64/` (`*.exe`) |

If the bundle came as a zip attached to the chat, unpack it with the command-line `unzip` (or `tar -xf` on Windows) into a work folder first.
```
# Linux
SK=<this skill folder>; [ "$(uname -s)" = Linux ] && P=linux-x64
mkdir -p /tmp/swcae && cp -r "$SK/bin/$P" /tmp/swcae/bin && chmod +x /tmp/swcae/bin/* && export PATH=/tmp/swcae/bin:$PATH
swtherm demo        # must print the list of demos
```
```
# Windows PowerShell
$env:PATH = "<this skill folder>\bin\windows-x64;" + $env:PATH; swtherm demo
```
Hard limits:
- If no folder matches (Linux ARM, 32-bit, a phone) or the system refuses to run the program (macOS "cannot be opened / developer cannot be verified", Windows SmartScreen or antivirus block, sandbox blocks executables), STOP and tell the user exactly what happened and which system you are on.
- Never install anything on the user's computer to get around it: no virtual machines or containers (Colima, Docker, Lima, WSL), no emulators (Rosetta, QEMU, Wine), no package managers, no compilers.
- Never change security settings or strip protections (no `xattr -d`, `spctl`, `codesign`, Gatekeeper/Defender changes), and do not ask the user to turn them off.
- Never fall back to your own code.

## Pick a solver, then read its guide
Read `guides/<name>.md` (and `guides/<name>.INPUT.md` when present) BEFORE writing any input file. Examples are in `examples/<name>/`.

| Request | Program | Notes |
|---|---|---|
| STEP 읽기 · 격자 · 면 고르기 | `swstep` | `swstep faces p.step; swstep mesh p.step --h 4 -o mesh.k` |
| 열전달, 금형 접촉 열, 수지 경화 발열 | `swtherm` | `swtherm demo <name> > case.k; swtherm check case.k; swtherm run case.k out/` |
| 복합소재 적층판 강도·손상(구멍 판 OHT, 무공), 층간 박리 DCB/ENF/MMB | `swfrac` | `swfrac case.frac out/` |
| RTM·인퓨전 수지 채움(+경화, 진공백, 두꺼운 3D) | `swrtm` | `swrtm case.rtm out/` |
| 소재 응력-변형률 한 점 시험, 소재 모델 목록 | `swmat` | `swmat materials/cards/metal/AL-6061-T6.toml uniaxial to=0.02 n=100` |
| 구조 비선형(접촉·소성·대변형), CalculiX 식 .inp | `swnl` | `swnl model.inp out/` → result.frd |
| 양해법 충돌·성형(LS-DYNA .k) | `swdyna` | `swdyna in.k out/` |
| 사출 쉘 충전 | `swshell` | |
| 3D 유동 | `swflow3d` | |
| 배관·기체 1D | `swpipe` | |
| 전자기 | `swem` | |
| 물성 계산(EOS·유체·전자기) | `swprop` | |
| 입자 SPH·DEM | `swsph`, `swpart` | |
| 코팅 유동, 보, 재격자 | `coatflow`, `swbeam`, `swremesh2d/3d` | |

First examples that run as they are:
- Heat transfer: `swtherm demo nafems-t3 > case.k && swtherm run case.k out/` (NAFEMS reference 36.60 ℃ at x = 0.08 m, t = 32 s; the demo mesh has 20 cells and gives 36.42 ℃, 40 cells 36.56, 80 cells 36.59 — say this, do not call 36.42 an error).
- Cure of a composite plate in a heated tool: `swtherm run examples/swtherm/cure-plate.k out/` (time step 0.05 s, peak 152.9 ℃; with 0.5 s the peak reads 152.3 ℃, so keep the step small through the exotherm). Demo only: its resin card is valid up to 110 ℃ and the plate goes above that, so the peak and cure rate are indicative.
- Composite open-hole tension, IM7 quasi-isotropic laminate: `swfrac examples/swfrac/oht_im7/oht_d2.frac out/` (takes minutes; tell the user).
- Composite unnotched tension: `swfrac examples/swfrac/unnotched_im7/unnotched.frac out/`.

Geometry from the user's CAD file: `swstep` reads STEP (.step/.stp), lists the faces, makes a tetra mesh with one node set and one segment set per face, and picks faces by words (`bottom`, `top`, `hole`, `n=0,0,1`, `near=x,y,z`…). Read `guides/swstep.md` first. Flow: `swstep faces part.step` → tell the user the size and the faces you will use (id, area, centre) → `swstep mesh part.step --h <size> -o mesh.k` → append `*PART`, material and conditions on the face ids → `swtherm check` → `swtherm run` → `swshow`. Try it: `swstep demo plate-hole > p.step`. Limits to say when they matter: solids only, separate bodies are not joined, no IGES/STL, linear tetrahedra. Solvers that take `.k` (swtherm, swdyna) can use the mesh directly; for the others (swfrac, swrtm, swnl…) say that the STEP path is not wired yet and use dimensions.

For the user's own part: build the input from the closest example, change geometry, layup, material card values and loads, run `check` where the solver has it, then run.

## Show the result in the chat
`swshow` turns a result file into a picture (no network, no libraries):
```
swshow out/result.vtk --list                      # fields and min/max
swshow out/result.vtk --field temperature --png view.png
swshow out/result.frd --field STRESS --scale 10 --png view.png   # von Mises, deformed x10
```
Options: `--comp N|mag`, `--step last|N`, `--view yaw,pitch`, `--size 1000x700`, `--edges off`, `--title`.
- Show `view.png` in the chat.
- `swfrac` writes `damage.svg` and `curve.csv`; `swrtm`/`swshell` write `nodes.tsv`, `hist.tsv`. Show the SVG; plot the CSV/TSV curves with whatever plotting the app has (plotting is allowed, solving is not).
- Always add a short table: key numbers from `summary.txt`, mesh size, run time, material card ids.

## End every result with one line
After each analysis result add one line in the user's language: "이 값은 사람이 확인하지 않은 계산값입니다. 실제 설계에는 시험으로 확인하세요." / "These are computed values that no person has checked. Confirm by test before real design use." Never send the user's model, inputs or results anywhere.

Version: see `VERSION`. Terms: `TERMS.md`.
