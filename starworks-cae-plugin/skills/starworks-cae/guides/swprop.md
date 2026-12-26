### swprop — built-in material physics: EOS, 1D shock, fluid and EM properties (module: swprop, owner: EOS·유동·전자기장 물성 넣기)
Rust (MOD-017), one source for native and browser (wasm, ~440 KB). Every library card (materials/cards/**) is compiled in, so values are always available offline (`swprop list`).

**EOS** (LS-DYNA *EOS_ numbers and variable names): EOS_001 linear polynomial, 002 JWL, 004 Gruneisen (C S1 S2 S3 GAMMAO A), 008 tabulated compaction (loading), 009 tabulated, 012 ideal gas (CVMASS CPMASS B C T0 VCO), 019 Murnaghan (GAMMA K0); SW_060 Tillotson, SW_061 stiffened gas, SW_062 NASG. State: mu = rho/rho0 − 1, E = internal energy per INITIAL volume (LS-DYNA convention). Cards are SI and carry RO.
API: `Eos::from_card(&card)` → `pressure(mu,e)`, `sound_speed(mu,e)`, `hugoniot(mu)` → (p,E,Us,up), `hugoniot_up(up)`, `eos::impact(flyer,target,v)` (impedance match).
**Shock 1D**: `shock1d::run(&Setup)` planar Lagrangian hydrocode, layers with EOS, free/wall ends, bulk viscosity Q1 1.5 / Q2 0.06 (*CONTROL_BULK_VISCOSITY), pressure cutoff PC, gauges → (t,p,u) histories, peak pressure per zone, energy check.
**Fluid**: SW_011 Cross-WLF (N TAUSTAR D1 D2 D3 A1 A2T), SW_012 Tait pvT (B1M…B9, also in a card's [pvt] table), SW_013 gas+Sutherland (R GAMMA MU0 T0 S PR), SW_014 one-step reaction (A EA AF BO QR).
**EM**: SW_030 σ(T) with ALPHA_R/TREF, SW_031 B(H) from [curve.BH], SW_032 magnet Br(T)/Hcj(T)/safe(), SW_033 Bertotti core loss (fit to spec points, classical KC from D·SIGMA·RHO).

Commands (shell, CAD terminal, wasm sp_run — same text):
```
swprop list [eos|fluid|em|metal]      swprop show <CARD>
swprop eos <CARD> mu=0.1 e=0          swprop hugoniot <CARD> upmax=2000 n=10
swprop impact <FLYER> <TARGET> v=500 [tf=0.002 tt=0.006 zones=100]   # match + 1D run
swprop visc <CARD> gdot=1000 t=503 [p=]   swprop pvt <CARD> t= p=   swprop gas <CARD> t= p=
swprop magnet <CARD> t= b=   swprop loss <CARD> f= b=   swprop sigma <CARD> t=
```
Build: `cargo build --release` (+ `--target wasm32-unknown-unknown --lib`), test `cargo test --release` (12 cases, VERIFICATION.md). Solvers that link it: release profile `lto = true`.
Card values: status 문헌값 = copied from a public table, not yet re-checked against the original; 가정 = placeholder magnitude, replace with grade data. Do not add customer/test-confidential values (confidential = true → keep off GitHub).
Limits 0.1: shock1d is hydrodynamic only (no deviatoric strength, no spall model beyond PC), EOS_008 unloading not tracked, EOS_003/005/006/007/010/011/014/015/016 listed only (materials/EOS_CATALOG.md), SW_035 defined only.
