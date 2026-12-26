### swnl — Rust implicit nonlinear FEM: rubber, J2, steps, contact, cohesive, couplings, erosion+ductile damage, 2D/3D remesh, beams (module: swnl)
Rust port of MOD-004/005 (same I/O, exit codes).
Build: `cargo build --release` → swnl, swremesh2d, swremesh3d, swbeam, swhomog. wasm: `--lib --no-default-features --target wasm32-unknown-unknown`.
`swnl model.inp outdir` → exit 0 done, 3 no convergence, 4 remesh needed, 2 input error. `swremesh2d|swremesh3d outdir/restart.inp newdir [h]`. `swbeam frame.inp outdir`.

Input = CalculiX .inp subset (MOD-004 INPUT.md):
- CPS3/4/6 (plane stress, σ33=0 via F33, frd THICK=t/t0), CPE3/4/6, CAX3/4/6 (x=r≥0, loads/RF 360°), C3D4/8/10. *ELASTIC, *PLASTIC table, *HYPERELASTIC MOONEY-RIVLIN|NEO HOOKE|OGDEN,N=. `**SW MAT, MODEL=MAT_xxx` + lines `A=..` / `LCSS: x y, ..` = LS-DYNA names via swmat MOD-019 (iso J2 → table, no damage; static).
- Many *STEP (state carries), OP=NEW drops load, *MODEL CHANGE,TYPE=ELEMENT|CONTACT PAIR,REMOVE|ADD. *BOUNDARY *CLOAD *DLOAD Pn *NODE PRINT.
- *SURFACE: elset+Sn, TYPE=NODE, or elset alone = all exterior faces.
- Couplings: *COUPLING+*KINEMATIC|*DISTRIBUTING, *RIGID BODY, *TIE, *EQUATION, *MPC PIN|TIE, `**SW SPRING, K=, DOF=, NAME=` lines `n1, n2|0`.
- Contact: *CONTACT PAIR,INTERACTION=,TYPE=NODE TO SURFACE|SURFACE TO SURFACE(two-pass); one surface name = self contact. *SURFACE INTERACTION/*SURFACE BEHAVIOR LINEAR kn/*FRICTION μ,kt.
- `**SW FRICTION, LAW=EXPDECAY|TABLE|VISCOUS|HERSEY` (under interaction or `RIGID=die`), `TAU=` filter; slip rate uses step time (seconds).
- Cohesive: `**SW COHESIVE, K=,TN=,TS=,GIC=,GIIC=,ETA=,TOL=` or *COHESIVE BEHAVIOR/*DAMAGE INITIATION/EVOLUTION; bilinear BK.
- `**SW BREAK, TYPE=SYM|PAIR, NSET=, BSET=, OPEN=, N=, CRIT=FORCE|STRESS|PEEQ|VCCT|CTOD|CTOA, RELEASE=, AFTER=CONTACT|FREE, MU=, MAXREL=, TOL=` breakable ties → release.csv, break.csv.
- `**SW TEMPERATURE, T=` (in step: ramps to it). `**SW CHANGE, TYPE=COUPLING|RIGID|TIE|EQUATION|SPRING|MPC|CONTACT, NAME=, REMOVE|ADD` in a step (re-add binds strain-free).
- `**SW RIGID PLANE|CYLINDER, NAME=, SLAVE=nset, FRICTION=μ|M m|STICK` + geometry; `**SW RIGID MOVE, NAME=, D=`; `**SW FBAR`; `**SW REMESH, MINJ=, MAXANG=, AT=, PEN=, EVERY=, AFTER=EROSION` + 2D size field `H=,HMIN=,HMAX=,WS=,WD=,HDIE=,GRADE=`, `**SW MESH WINDOW, X1,Y1,X2,Y2,H`; `**SW EROSION, PEEQ=, MISES=, DAMAGE=YES, MINFRAG=, PIECE=KEEP|FIX`; `**SW CONTROLS, MAXIT=, RTOL=`; `**SW SOLVER, TYPE=`; `**SW KILL, ELSET=`.
- `**SW EIGENSTRAIN, FILE=|table` (x y z + eps_th/eps_cure/eps | eps1-3+a1,a2 | exx..exz), nearest Gauss pt, in step = ramped; F_e=F(I+E)⁻¹; remesh maps it.
- 0.6 forming (DEFORM-like): `**SW DAMAGE, TYPE=NCL|CL|BROZZO|OYANE|RT|AYADA, DC=, A=, ERODE=YES, SOFT=` after *MATERIAL (sv 8 = D, frd DMG, damage.csv). `**SW RIGID PROFILE, NAME=, SLAVE=ALL|nset, FRICTION=, KT=0.01, D=dx dy` + lines `x, y, R` (2D die polygon, round corners; status frozen in Newton, curvature tangent).
- Beam: *BEAM SECTION,SECTION=RECT|CIRC|PIPE|BOX|I|L|C|GENERAL.

Outputs: result.frd, pv.csv, hist.csv, energy.csv (ie,we,wc), removed.csv, damage.csv, contact_sum.csv, contact.csv (`**SW CONTACT OUTPUT, GAP=|NODES=NO`), status.json, restart.inp+state.swx, summary.txt; swbeam beam_*.csv.

Remesh loop: exit 4 → swremesh2d|3d restart.inp, rerun, join pv.csv. CAD: `nl` (ext/fem/femnl.js).

Verify (bash verify/…): v05/run_v05.sh (17, ≤0.2 %), run_rust.sh (19), v02 (20), v03 (25), v031, swmat (10), v04_remesh3d, v041_2d (19, ≤0.12 %), v05_forge (≤0.5 %), `cargo test --release --test eigen`.
3D remesh: surface → femmesh tets (vendor/), nodes snapped to old surface and out of dies; state, sets, faces remapped; killed elements dropped; **SW tables kept. One body + rigid dies (no *TIE/*CONTACT PAIR/*EQUATION/*MPC).
Limits: blanking → swdyna form2d. Node-to-surface only (two-pass, self; no mortar). Erosion: Sn surfaces drop dead faces, die nsets not extended. spring small-disp; no T6 remesh. No *MPC BEAM, joints; spot welds = **SW BREAK PAIR (node ties); 3D plasticity uses LU.
