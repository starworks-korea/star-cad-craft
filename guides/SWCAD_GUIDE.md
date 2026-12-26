# Star CAD Craft (스타 CAD 크래프트, formerly Starworks Craft CAD) — AI guide

**Rule 1 — text commands first (always, without being told):** when you are connected to this CAD (VS Code folder, Claude in Chrome, WebMCP, the CAD chat panel), drive it with Command Terminal text commands (in a .swcad file, `CAD.run("…")`, or the cad_run tool). Every workbench — Part, Sketch, Assembly, Drafting, Robot, FEM, Flow, Scan — has commands that do in one line what its dialogs do field by field. Do not click menus or fill dialogs one field at a time. Use the mouse/screenshots only when the user asks for it or no command exists; then tell the user which command is missing. **Run first, ask after:** for analysis, start from the example or the defaults (e.g. `flow example knife`, `fem add` … `fem solve`) and show the result; then ask the user for the real conditions and change them. Do not stop to write plan documents or questions before the first run. **Analysis is one module (only the analysis type changes):** the menus/commands give mesh + analysis domain and the combined conditions (loads, flow speed …). Anything the menus and commands do not cover — a new algorithm, a missing analysis type, refining the mesh during a run — is the AI's job: build it with the procedures in the Starworks CAE library (starworks-cae-library: AGENTS.md first, then MODULES.md section 7 (how the AI adds algorithms and material models), nonlinear/numerical/NUM-010_AI_ADAPTIVE_REMESH.md (mesh refinement during a run), module AI_GUIDE.md, own Fortran solvers), run it, and bring the result back into this CAD.

Star CAD Craft is an AI-connected CAE system that runs in the browser: it analyzes the physics of robots and products, drives the robot from the results, and shows how the product deforms and moves (scan comparison, inspection, structural/flow/EM/composite analysis, robot control; Rust/WebAssembly engine; workbenches Part Design, Sketcher, GSD, Assembly, Drafting, Robot, FEM, Flow, Scan). Modeling is the means; review, inspection, analysis and prediction are the purpose.
Units are **mm and degrees**. Put the bottom face on the XY plane (Z=0) and main edges along X/Y. Reply to the user in Korean (polite 존댓말) when they write Korean.

## How you can drive it
1. **Code file (.swcad)** — the model *is* a text program. In a folder connected from the CAD (Tools > Code Modeling: Connect Folder), every save of a `*.swcad` file makes the CAD clear the model and re-run the whole file, then write back
   - `<name>.result.json` — `ok`, `error {line, msg, src}`, every executed line with OK/ERR, created tree names, final tree, variables, elapsed ms, `time`
   - `<name>.png` — picture of the 3D view after the run
   Loop: edit + save → wait ~2 s → read result.json (its `time` must be newer than your save) → fix `error.line` → save again.
   In VS Code, saving a .swcad opens the 3D view by itself. While it runs, result.json says `"status": "opening"` or `"running"` — wait 3 s and read again (FEM solve can take 5–30 s); `"status": "done"` is the real result. Do not ask the user to open the view.
2. **Command Terminal** (status bar input, "커맨드 터미널") — the same commands, typed one line at a time.
3. **In the page with JavaScript** (Claude in Chrome etc.): `await CAD.run("sketch xy; rect 0,0 100,50; pad length=20")`, `await CAD.state()`, `await CAD.look()`, `CAD.click / drag / type / key / menu`. `SW.run(text)` is the raw form. `SWCode.runText(swcadText)` runs a whole .swcad program (variables and loops included).

## .swcad syntax
| line | meaning |
|---|---|
| `# …` or `// …` | comment (also at line end) |
| `let NAME = expr` | variable (can be set again) |
| `{expr}` | replaced by the computed number inside any command line |
| `for i = 0 to 3 [step 1]` … `end` | loop |
| `repeat N [as k]` … `end` | loop N times, counter `i` (or k) = 0,1,… |
| anything else | one CAD command (table below); `;` also separates commands |

Expressions: `+ - * / % ^ ( )`, `sin cos tan asin acos atan atan2` (degrees), `sqrt abs min max round floor ceil pow hypot`, `pi`.

```
# bracket.swcad
let W = 80
let H = 40
let T = 10
sketch xy
rect 0,0 {W},{H}
pad length={T}
for k = 0 to 2
  hole d=6 depth={T} x={(k-1)*25} y=0   # hole x,y are measured from the CENTER of the body top face
end
fillet r=2
view iso
```

## Commands (from the running CAD, 2026-12-15)
| command | args | meaning |
|---|---|---|
| `help` | [명령] | 명령 목록·쓰는 법 |
| `tree` |  | 트리 이름 목록 |
| `sel` |  | 지금 고른 것 |
| `measure` |  | 고른 바디의 체적·면적·무게중심 |
| `state` |  | 작업대·문서·메시지(JSON) |
| `new` | part \| product | 새 문서 |
| `undo` |  | 한 단계 되돌리기 |
| `redo` |  | 다시 하기 |
| `fit` |  | 모두 화면에 맞추기 |
| `view` | iso\|front\|back\|top\|bottom\|left\|right | 보는 방향 |
| `shade` |  | 음영 |
| `edges` |  | 음영+모서리 |
| `wire` |  | 와이어프레임 |
| `workbench` | part\|gsd\|assembly\|drafting | 작업대 바꾸기 |
| `select` | <이름> | 트리에서 고르기 |
| `hide` | <이름> | 감추기/보이기 바꾸기 |
| `show` | all | 모두 보이기 |
| `delete` | <이름> | 트리 항목 지우기 |
| `edit` | <이름> | 피처 수정 창 열기 |
| `sketch` | xy\|yz\|zx | 기준 평면에 스케치 들어가기 |
| `line` | x,y x,y [x,y …] | 스케치 선(점을 이어 그림) |
| `rect` | x,y x,y | 스케치 사각형(대각 두 점) |
| `circle` | x,y r=반지름 | 스케치 원 |
| `exit` |  | 스케치에서 나가기 |
| `pad` | length=mm [reverse] [mirrored] | 마지막 스케치를 돌출 |
| `pocket` | [Sketch.N] depth=mm [through] [reverse] | 스케치로 파내기 |
| `hole` | d=지름 depth=mm [x=..] [y=..] [four] | 바디 윗면에 구멍 |
| `fillet` | r=mm | 바디 모서리 둥글리기 |
| `chamfer` | size=mm | 바디 모서리 모따기 |
| `shell` | t=mm | 바디 속 비우기 |
| `point` | x,y,z | 3D 점(GSD) |
| `line3d` | Point.A Point.B | 두 점을 잇는 3D 선(GSD) |
| `plane` | xy\|yz\|zx\|Plane.N offset=mm | 띄운 평면(GSD) |
| `newpart` | [enter] | 조립 안에 새 Part (enter = 바로 고치기) |
| `editpart` | <부품이름> | 조립 안 부품을 제자리에서 고치기(Part Design) |
| `back` |  | 부품 편집을 마치고 조립(Product)으로 |
| `fix` | <부품이름> | 부품 고정(Fix) |
| `fixtogether` | <부품> <부품> … | 부품들을 지금 자리 그대로 묶기 |
| `multi` | <부품> count=N spacing=mm axis=x\|y\|z | 부품을 같은 간격으로 여러 개(Multi Instantiation) |
| `explode` | [coef=1.2] \| off | 분해 장면(자동) 켜기·끄기 |
| `subproduct` |  | 조립 안에 하위 Product |
| `airules` |  | CAD 에 들어 있는 스타웍스 설계 지침 묶음 보기 |
| `fem` | add\|size\|material\|mesh [quality]\|fix\|disp\|force\|pressure\|solve\|modal\|result\|play\|stop\|vtu\|video\|clear … | 구조 해석(선형 정적)을 글로: fem add → fem mesh → fem fix xmin → fem force xmax fz=-1000 → fem solve |
| `flow` | new\|parts\|add\|plane\|sides\|side\|quality\|example knife\|new slot\|knife\|set\|inlet\|moving\|rotate\|wall\|step add\|solve\|export\|result\|show\|line\|chart\|time\|play\|stop\|video\|view\|info\|exit … | 유동 해석을 글로 — 범용: flow new → flow add <파트>(그 모양이 유체 영역, wall 을 붙이면 막는 벽) → flow sides → flow side 2 inlet · flow side 4 outlet → flow inlet q:20 → flow step add run t:0.004 → flow quality(격자 크기·가로세로 비·품질 색) → flow solve · 예제: flow example knife(바로 보여 줌) · 나이프: flow new knife → flow moving u:5 → flow step add 가속 t:0.004 u:10 ramp → flow solve(크롬 안에서 풀기) → flow show stream:12 → flow line 3,0 3,0.3 → flow video mp4 |
| `robot` | list\|load <id>\|joints q1 q2 …\|goto x y z [rx ry rz] [L]\|point J\|L [vel=]\|arc vx vy vz ex ey ez [angle=]\|points\|del N\|set N [vel=] [here]\|play\|clear\|check\|program\|tcp\|origin\|mount\|place\|add\|use\|remove\|cell\|import tool\|env\|collide\|save\|export\|api\|run {JSON} | 로봇 작업대를 글로 (자세·이동·점·원호·재생·프로그램·툴·원점·배치·여러 대·저장) |
| `aiguide` |  | AI 안내서 전체(명령·.swcad 문법·창구·규칙) — AI 가 처음 연결될 때 자동으로 받는 글 |
| `comp` | help\|mat\|stack\|ply\|rules\|calc\|drop\|tjoint\|dropmodel\|rosette\|fiber\|result … | 복합재 적층: comp stack "[45/-45/0/90]2s" → comp rules → comp calc nx=100 → comp drop n=4 → comp dropmodel |
| `usage` | on\|off\|show\|send\|clear | 사용 기록(명령 이름·횟수만) 켜기·끄기·보기·보내기·지우기 |

Start state: each run starts a fresh **Product (assembly) with one Part edited in place** — so assembly, FEM, robot, CAM and scan work can follow in the same document. Use `back` to return to the Product, `newpart enter` for another part. If the first line is `new part` / `new product`, that line decides instead.
Two-way: work done on the screen (menus, buttons, Command Terminal) is appended to the end of the .swcad — typed commands as they are, menu actions as `ipc {…}` lines (replayable; keep them as they are or rewrite them as commands). Work the code cannot rebuild (opened files, FEM, scan, robot) is written as a `# (screen) …` comment; the next run redraws from the code without asking and result.json `warn` says what screen work was dropped. View-only actions (camera, robot view) are not written.
Notes: enter a sketch with `sketch xy|yz|zx|Plane.N`; points are `x,y` in that sketch plane (yz: H→Y V→Z, zx: H→Z V→X). `pad`/`pocket` close the sketch themselves and use the last closed sketch.
`hole`, `fillet`, `chamfer`, `shell` act on the active body. **`hole x= y=` are offsets from the center of the body's top face**, not sketch coordinates (a 80×40 block made by `rect 0,0 80,40` has its holes at x=-25…25, y=-5…5). Tree names look like Sketch.1, Pad.1, Pocket.1. The CAD often starts in a Product (Product1 with Part1); in a Product, `sketch xy` edits the current part in place.
## Analysis, robot and other modules in the same file
### FEM — structural analysis (module: fem, owner: FEM thread)
After modeling, the same .swcad can go on to a structural analysis (linear static, solved in the browser by the built-in Rust solver) and robot motion. Faces are chosen by **xmin xmax ymin ymax zmin zmax** (the flat face at that end of the model) or **at=x,y,z** (the face nearest that point).
```
# … modeling lines above …
fem add                 # all components of the Product → FEM parts (FEM workbench opens)
fem material al         # steel | al | ss | abs | pla | cfrp  (or: fem material E=70000 nu=0.33)
fem size 4              # mesh size mm (optional; default = bounding diagonal / 20)
fem mesh                # also prints mesh quality per part (size, aspect ratio, quality q, angles, bad count)
fem mesh quality        # quality numbers again; verdict ok | warn | bad | inverted
fem fix xmin            # clamp the face at the smallest x
fem force xmax fz=-500  # total force in N, spread over the face (also: fem pressure zmax p=1, fem disp xmax ux=0.1)
fem solve               # colors show von Mises; the summary goes to result.json "fem"
fem result              # max Mises (MPa), max displacement (mm)
fem play deform speed=1 # animate the deformation (fem play steps = time steps; fem stop)
fem vtu                 # save results as .vtu (ParaView: Slice, Plot Over Line, Warp By Vector)
fem view save side      # remember the current 3D viewpoint (position, direction, zoom) as "side"; fem view list
fem video mp4 view=side # MP4 (default) or GIF of one deform cycle; view= saved name or iso|front|top|…, zoom=1.5, fps=20, steps = time steps
                        # the video uses that viewpoint only (screen unchanged), so every re-run can give the same shot
```
Mesh quality (all analysis types, shared SWMeshQ): **check it before `fem solve`**. q = shape quality 0–1 (1 = equilateral triangle / regular tetrahedron / square), AR = aspect ratio (1 = ideal). Bad = AR > 30, q < 0.1, min angle < 5° (tet dihedral) / 10° (faces), or inverted → the answer is not trustworthy: make `fem size` smaller near the bad spot (or a local size), avoid very thin features, then `fem mesh` again. Warn = AR > 10 or q < 0.3 (fine away from the region of interest). `fem solve` adds a ⚠ when bad elements remain. In the window, the bottom-bar mesh view button cycles faces+edges → faces → **quality colour** (green good, yellow warn, red bad) → edges → hidden.

Saving: every analysis (structural, vibration, composite, flow, electromagnetic) is one file type, `<Product>.<analysis name>.Analysis_SW` (JSON; only its `type` differs: static · modal · frf · flow · em_static). It is saved together with the Product (Ctrl+S / File > Save Management shows a row like "FEM.1 · 구조 해석") and comes back when the Product is opened. Results (.frd, .vtk, csv) stay in their result folder; the file only records their names. There is no separate analysis save command.

### Composite laminate — plies, rosette, CLT, failure & drop design (module: comp, owner: 복합소재 적층 스레드)
CFRP/GFRP parts are **not analysed as drawn**: design the stack, check rules, compute, then redesign. Inside the FEM workbench; maths in the browser (laminate.wasm, Rust). Ply-by-ply solid/delamination solve = cae-library module MOD-012 `swx_laminate` (Fortran) — never write your own solver.
```
comp help                          # order + rule codes
comp mat list                      # 0: CFRP-T300-5208, 1: GFRP-EGLASS-EPOXY (textbook values); comp mat t300 xt=1600 … edits
comp stack [45/-45/0/90]2s mat=t300  # notation: [..]s symmetric, ±45, 0_2 = two 0° plies; ply 1 = tool side
comp rules                         # DR-001..005 violations (fix all warn/error before going on)
comp ply i=3 angle=30 | i=5 box=xmin,xmax,ymin,ymax,zmin,zmax | i=5 all   # partial plies → thickness zones
comp calc nx=100 ny=0 nxy=0 mx=0 my=0 mxy=0   # N in N/mm, M in N·mm/mm → per-ply IRF, worst + remedy
comp drop n=4 slope=20             # which plies to drop where (thick → thin)
comp dropmodel strain=0.002        # saves <name>_drop.inp: solid ply-drop local model for MOD-012
comp tjoint r=5 flange=30 step=20  # rib / T-joint: flat seat zone, tab lengths, noodle area
comp rosette kind=parallel origin=0,0,0 x=1,0,0 up=0,0,1   # kinds: parallel|cylindrical|hoop|radial
comp fiber on ply=1                # draw fibre directions on the FEM mesh (comp fiber off)
comp result                        # after opening MOD-012 output (Laminate Results button): worst ply / interface
```
**Order.** mat → stack → rules (fix) → calc → if thickness changes: drop → dropmodel → user runs `swx_laminate x_drop.inp out/` → result → redesign. Repeat until IRF < 1/SF (SF 1.5 → IRF ≤ 0.67).
**Rules you must apply when proposing a stack.** DR-001 symmetric; DR-002 balanced (+θ with −θ); DR-003 ≥10 % of 0, ±45, 90; DR-004 ≤4 same angle in a row; DR-005 ±45 (or fabric) on both surfaces; DR-011 never drop a surface ply; DR-012 no adjacent plies dropped at one station; DR-013 step ≥ 3× dropped thickness; DR-014 taper 1:20 (1:4 failed delamination in our test, 1:20 → 0.61); DR-020..022 T-joint: no skin drops under the flange seat, corner R ≥ 3–5 mm, fill the noodle, tab steps 20 mm.
**Remedy by governing mode.** fiber_t/fiber_c → add 0° in load direction (check buckling in compression); matrix_t → add 90°, break up same-angle blocks; shear/matrix_c → add a ±45 pair; delam → gentler taper, continuous surface plies, move drops toward the mid-plane.
**Criteria.** Tsai-Wu [Tsai1971], Hashin 3D [Hashin1980] (gives the mode), max stress, Tsai-Hill, Hoffman, delamination [Brewer1988]. IRF = 1/RF (≥1 fails). ABD from classical laminate theory [Jones1999].
**Limits.** CLT = plate far from edges/drops; free edges, drops, rib corners need MOD-012. Linear only, no progressive damage, no draping/forming simulation yet. Ply regions are boxes. Material values are textbook — ask the user for the supplier TDS before a real design.

### Modal — natural frequencies and mode shapes (module: modal, owner: vibration thread)
Vibration basics run in the browser (built-in Rust solver femsolve, `*FREQUENCY` step). It uses the same FEM model as `fem` (parts, mesh, material, fixed faces); loads are ignored. With no `fem fix` the part is free–free and the first 6 modes are rigid (0 Hz).
```
fem add
fem material steel      # density is taken from the material (steel 7.85e-9, al 2.7e-9 t/mm³ …)
fem mesh
fem fix xmin            # optional: clamp; leave out for a free–free part
fem modal 6             # first 6 natural frequencies (Hz); each mode becomes one result step
fem play deform         # animate the mode shown in the Results window (pick mode 1, 2, … there); fem stop
fem video gif           # record the mode shape like any result
```
Order: add → material → mesh → (fix) → modal → play/video. Saving the Product stores it as the same FEM analysis file (<Product>.FEM1.Analysis_SW) with type "modal" and model.modal.n; `fem solve` switches it back to type "static".
result: the command returns `modal.freq_Hz`, `modal.meff_xyz` (effective-mass ratio per mode, x y z), `modal.sturm` (1 = Sturm check passed, no missed mode), `modal.dof`.
Limits: solids and flat 2D only (no shell bending, no beams); couplings and contact are ignored; one browser thread, about 20 000 DOF in ~10 s. Frequency response (harmonic forcing, base shaking), bigger models and the reference solver are in the library module MOD-006 `swx_modal` (Fortran, PC or rented server) — say so to the user when they need those.

### Robot — motion and robot programs (module: robot, owner: robot/VS Code thread; source: Starworks robot-control guide v3)
Robots (id): Doosan A0509 `doosan_a0509` (DRL, reach 900 mm), A0912 `doosan_a0912`, Epson T6-B602S SCARA `epson_t6b602s` (SPEL+, reach 600 mm), LS6 `epson_ls6b602s`, Denso VS060 `denso_vs060` (PacScript, reach 605 mm), router `router_mr_lm6090`, MCT `mct_3axis`.
Commands: `robot list` · `robot load <id>` · `robot joints q1 … q6` · `robot goto x y z [rx ry rz] [L] [vel:]` · `robot point J|L [vel:mm/s or °/s]` · `robot arc vx vy vz ex ey ez [angle:deg] [vel:]` (arc from the last point through the via point to the end; `angle:360` = full circle) · `robot points` · `robot del N` · `robot set N [vel:] [type:J|L] [here]` · `robot play` · `robot clear` · `robot check` (path + pose) · `robot program` (DRL / SPEL+ / PacScript text for the loaded robot) · `robot api` (list for `robot run {"cmd":…}`).
Cell: `robot tcp x y z [rx ry rz]` (flange→tool tip) · `robot origin here|clear|x y z [rx ry rz]` (work origin) · `robot mount floor|wall|ceiling [yaw:] [base:x,y,z]` · `robot place x y z [nx ny nz]` · `robot add <id> [x y z]` / `robot use <uid>` / `robot remove <uid>` (several robots) · `robot cell` (robots with uid, objects) · `robot import tool|env` (STEP/IGES/STL: give the file first with CAD.useFiles, or the user picks it) · `robot collide on|off [stop]` · `robot save cell|all|program` · `robot export [tsv]`. Real-robot link is not a text command (safety).
Order: load → clear → goto + point (first point J) → arc / more points → play → check → program. Point types other than J and L are an error.
Circles: use `robot arc`, not many short L moves (16 lines on R 100 = 1.9 mm error). The program turns arcs into each maker's arc command — Doosan `movec(via, end, angle=)`, Epson `Arc` (XY plane) / `Arc3` (3D) split into half arcs joined with CP, Denso `Move C`. Epson/Denso arc output must be checked against the manual before use.
Safety: never move a real robot unless the user asks and someone is at the E-stop; first real test ≤ 100 mm/s with 10–30 % override; never send points beyond the reach above; do not invent robot commands that are not listed — say "not available"; report simulation results as simulation, not as real motion.

### Flow — coating-flow analysis screen (module: flow, owner: Flow UI thread)
2D section flow (knife coating, slot die; resin + air, moving web). The case is prepared, **solved inside the browser** (Rust/wasm port of swx_flow2d, in a Worker; nothing to install) and shown here. About 6 s of computing per 1 ms of flow time on the coarse mesh; one step reaches steady state in about 10–15 ms. Six buttons only (Setup, Boundary, Steps, Solve, Results, Exit) — everything else is these text commands. Boundary colors: inlet green, outlet red, opening cyan, wall grey, moving/rotating wall purple, symmetry yellow.
```
flow example knife                # one-shot demo: sets up knife coating (3 steps) and plays a pre-solved result — use this to show the whole flow
flow new                          # GENERAL model (default): fluid region taken from assembly parts, cut by a plane into a 2D section
flow parts                        # lists the assembly components (id, name) and which are used
flow add Channel                  # that part's shape = FLUID region, its outline = walls.  flow add Block wall = a solid obstacle.  flow add all · flow remove <part>
flow plane xy off=0               # cutting plane xy|yz|zx and offset mm (default xy at 0)
flow set h=0.15 fill=full         # cell size mm (0 = automatic), fill=full|empty (region starts full of resin or empty); resin= t= as below
flow sides                        # numbered outline sides (kind, length, midpoint) — every side starts as a wall
flow side 2 inlet                 # kind of side n: wall | moving | inlet (flow rate) | pinlet (pressure) | outlet | opening | symmetry.  Then values: flow inlet q=20 · flow inlet h=50 · flow moving u=5
                                  # then the same as below: flow step add … → flow quality → flow solve → flow show / line / chart / video
# --- ready-made examples (knife coating, slot die) ---
flow new knife                    # knife | slot — opens the Flow workbench, builds the section and its boundaries
flow set G=0.2 resin=vinylester T=25 mesh=L1   # section sizes in mm (knife: G Lk Lpool Ldown Ytop; slot: G hs Ls Lup Ldn Aup Fdn Hair), mesh=0.7|1|1.5 (coarse default|normal|fine)
flow inlet h=50                   # knife: resin head mm.  slot: flow inlet q=20  (mm²/s per unit width)
flow moving u=5                   # web speed m/min (moving wall)
flow rotate rpm=30 d=100          # the same wall as a roll: surface speed = π·d·rpm
flow wall theta=45                # contact angle °
flow step add start t=0.004 u=5 first     # steps before solving: end time s, values that change in that step
flow step add accel t=0.008 u=10 ramp     # ramp = change gradually during the step (also q= h= temp=)
flow step add steady t=0.012
flow solve                        # solves in the browser and waits; frames appear while it runs. flow solve bg = start and return, flow solve status, flow solve stop
flow export                       # optional: saves <name>.flw for the PC solver swx_flow2d
flow info                         # cells, boundaries and their values
flow diag                         # self-check when the toolbar icons or the section do not show (icons, coatflow.wasm, camera, last error) — report this text to the developer
flow result                       # frames, time range, flow through each Line
flow show color=u stream=14       # color=u|alpha|p|mu, stream=N|off (streamlines), vector=on|off
flow show mesh=on bnd=off         # mesh lines / boundary symbols over the result; "flow show next" cycles boundaries → mesh+boundaries → mesh → result only (same as the [보기] button on the bottom playback bar)
flow quality                      # (= flow mesh) mesh size / shape / quality text: cell size dx·dy, aspect ratio max·mean, neighbour size ratio, cells across the narrowest passage, share of good/caution/poor cells — and switches the view to quality colours (green good, yellow caution, red poor). flow show quality=on|off. Works before solving
flow line 0.5,0 0.5,1.2           # a line across the flow (mm) → flow rate mm²/s, mean speed, wet thickness
flow chart                        # flow rate and film thickness against time, with step marks
flow time 0.008                   # jump to the frame nearest that time
flow play speed=2                 # flow stop.  While it plays, the view can be turned and zoomed
flow view save side               # remember the current viewpoint; flow view list
flow video mp4 view=side zoom=1.5 # MP4 (default) or gif, fps=10; uses that viewpoint only, so every re-run gives the same shot
flow exit
```
- Order: new → set/inlet/moving/wall → step add … → solve → show/line/chart → video.
- General model order: add a part to the assembly (its shape is where the fluid is) → flow new → flow add <part> → flow sides → flow side n <kind> → flow inlet/moving values → flow step add → flow quality → flow solve. The user can also drag a part from the tree onto Flow.1, and click a side in the 3D view to set its kind.
- Mesh quality limits (orthogonal grid): aspect ratio ≤5 good, ≤20 caution (cells stretched along the flow in a constant-height passage or thin film: ≤50 good, ≤100 caution); neighbour size ratio ≤1.3 good, ≤2 caution; cells across a narrow passage ≥4 good, ≥2 caution. Grade poor = more than 5 % poor cells. If `flow solve` returns a line starting with ⚠, it is a mesh warning: tell the user and offer a smaller cell size (`flow set h=`) before trusting the numbers. The Solve button asks for confirmation when the grade is poor. `flow info` starts with the same quality text.
- General model limits: 2D planar section only; sloped or curved sides become stair-steps on the grid; one moving-wall direction; no rotating zone or axisymmetry yet; at most 60,000 cells.
- Limits: the boundary kind at each place is fixed by the section type (values can be changed); symmetry, axisymmetric and periodic are not available yet; rotation = a rolling wall only (no rotating zone); results are viewing only — use the .vtk files in ParaView for sections and probes.
- Safety: nothing is sent outside; `flow export` and `flow video` download files to the user's PC.

### Usage record — counts which commands are used (module: usage, owner: VS Code / code-modeling thread)
Off by default. When the user turns it on (Tools > Usage Record…, or `usage on`), the CAD counts only command names, how they were called (button, shortcut, text command, AI), workbench minutes, 3-command sequences and friction signals (undo within 10 s, errors, repeats). No dimensions, geometry, file/part/person names or command arguments. Groups: cad (modeling, drawing, assembly, scan), robot (robot, camera, CAM), analysis (FEM, flow, vibration, EM, materials).
Commands: `usage show` (the exact usage_record.toml that would be sent) · `usage on` · `usage off` · `usage send` · `usage clear`.
When on, it is sent once a week to Starworks to improve the most-used features.
Rules for AI: never turn it on, send it or change it unless the user asks you to in their own words; `usage show` is fine when the user asks what is recorded.
Every run starts again from an empty Product, so keep the modeling lines above the fem/robot lines.

### Run report — what failed, how it was fixed, how long it took, which settings made it faster (module: report, owner: 고객 사용 기록 thread)
After **every** analysis you run for the user (finished or failed), write one small TOML file `starcad_reports/YYYYMMDD-<module>-NN.toml` in the work folder, format `swx-report/1`:
`schema = "swx-report/1"`, `date`, `source = "customer"`, `module`, `module_version`, `analysis` (static_linear, static_nonlinear, contact_static, explicit_forming, explicit_impact, implicit_springback, blanking_fracture, forging_remesh, modal, frf, thermal_steady, thermal_transient, cure, flow_2d, flow_3d, flow_rtm, injection_shell, em_static, laminate, rve, particle_dem, topology, other), `summary` (one line);
`[machine]` os, cpu_cores, threads_used · `[model]` dims, elements, nodes, dof, element_types, h_mm (representative element size), sim_time_s · `[result]` exit (ok|not_converged|error|stopped), wall_s, steps, energy_ratio, hourglass_pct, kinetic_pct, accuracy, compared_with · `[result.phases]` element_s, contact_s, solve_s, output_s, remesh_s (if measured) ·
`[[errors]]` where, message, cause, fix, fix_kind (setting|input|code|workaround|not_fixed), worked ·
`[[tuning]]` setting (mass_scaling, time_step, sim_time, mesh_size, mesh_adaptive, remesh_interval, element_formulation, hourglass, contact_penalty, contact_type, damping, symmetry, solver_method, linear_solver, tolerance, load_steps, threads, output_interval, other), before, after, wall_s_before, wall_s_after, effect (yes|partial|no), accuracy_change, note.
Only what you measured — leave a field out rather than guess.
**Never put in it:** geometry, coordinates, node/element lists, real load or material values, file paths, file/part/company/customer/person names, part numbers, e-mail addresses. Settings values, times and counts are what is wanted.
Show the file to the user and say in one line what it is for ("so Starworks can make the solver faster and more reliable; no model data"). Send it only if the user agrees in their own words. Then send it to Starworks' private receiver (no account needed; only Starworks can read what arrives): `curl -sSL -X POST -H "Content-Type: text/plain" --data-binary @starcad_reports/<file>.toml https://script.google.com/macros/s/AKfycby-SVjobZ7kvPV2lds2v8lcVWINFK84CAha77SHQ8OIYUbkt1-HZGLGc4bHmJmnQXPr/exec` — the reply `ok` means received; `rejected` means remove paths/e-mails and send again. If sending is not possible, keep the file in `starcad_reports/`.
 result.json gets `fem: {maxMises, maxDisp, nodes}` after fem solve.

Only the commands in this table exist — do not invent others; if something is missing, say so to the user.

## Starworks design rules
The full design rules built into the CAD are in **SWCAD_RULES.md** in this folder — read it once and follow it for the whole session.
