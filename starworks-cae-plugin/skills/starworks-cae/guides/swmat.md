### swmat — material-point library: LS-DYNA *MAT_ numbers and variable names, separate from solvers (module: swmat, owner: material-model thread)

What: Rust crate (rlib) that computes stress updates for material models. Solvers (swnl, swform, CAD wasm) call it; matrix solvers never contain material formulas. Card format: materials/FORMAT.md. Full LS-DYNA list with our status: materials/MAT_CATALOG.md.

Models (0.12): MAT_001 002 003 004 005 006 007 012 014 015 018 019 024 026 034 034M 036 037 039 053 057 063 064 076 081 082 089 098 103 106 107 112 120 122 122_3D 122_TABULATED 123 125 127 133 165 181 183 190 214 224 234 235 249 249_CRASH 249_UDFIBER 255 277 293, SW_100_VOCE, SW_101_KIM_VAN (Kim-Van 2022 J2/J3 anisotropic, shell; [table.LCID] axis T = curve per temp, [curve.LCE] E(T), also 036); add-ons MAT_ADD_EROSION (SIGVM SIGP1 MXEPS EFFEPS MXPRES MNPRES SW_CL), MAT_ADD_THERMAL_EXPANSION (ALPHA_TE, ALPHA_B/C, LCID/Y/Z_TE, MULT*_TE, TREF_TE; card [expansion]), MAT_ADD_CHEM_SHRINKAGE ([curve.LCID_CS]), MAT_ADD_PERMEABILITY (PERM PERMY PERMZ PMTYP LCKZ; `model.permeability(&st)`), MAT_ADD_DAMAGE_GISSMO (DTYP [curve.LCSDG] ECRIT DMGEXP DCRIT FADEXP LCSRS) and _DIEM (NDIEMC DITYP 0 ductile/1 shear, [curve.P1] [curve.P1_2], P2=ks, DETYP 0 linear/1 exp, Q1, DCTYP, SW_LE element length) on any plastic model. Rate filter: 024 VP=3 (R=C)/4 (RFILTF), 064 RFILTF, SW_RFILT any J2.

Commands
- Build: `cargo build --release` (in modules/MOD-019_swmat). Solvers: `swmat = { path = ".../MOD-019_swmat" }`, release profile lto="fat", codegen-units=1.
- Material-point test (like a single-element test): `swmat <card.toml> uniaxial to=0.2 n=200 [rate=0.001] [angle=45] [ps]` -> csv eps,sig,eps_p. `swmat <card.toml> shear to=0.5` -> csv gamma,tau. `swmat list`.
- Verify: `cargo test --release` (76 + kimvan 10, VERIFICATION.md); swnl `**SW MAT` (MOD-013 verify/swmat, 11).

API (Rust)
- `Card::from_toml(text)` or `Card::new("MAT_036").set("E",70000.).curve("LCID",&x,&y)`.
- `Model::from_card(&card)` -> Model. `model.is_shell_only()`, `model.is_f_based()`.
- Solid: `update(&mut State, de:[f64;6], dt)` -> Cauchy stress (Voigt 11 22 33 12 23 13, strain increment with engineering shear, already rotated).
- Shell: `update_ps(&mut State, [dex,dey,dgxy], dt)` -> [sx,sy,txy]; thickness strain increment in `State.dez`.
- Large strain / rubber / prepreg: `cauchy(&mut State, F, F_prev, dt)` -> 3x3 Cauchy.
- State: sig, eps_p, eps_pt, alpha, d, failed, temp (set by solver, deg C), doc (degree of cure, MAT_277), rate, eps, h, sig_eff (undamaged), dv (damage internals), fld (FLD index, MAT_039/190). MAT_277 heat rate = h[1].

Order for AI: read card -> check id in MAT_CATALOG.md -> `swmat card uniaxial` vs card curve -> report model id, card id, version.

Outputs: csv from the CLI; in solvers, stresses and State per integration point.

Limits: material axes (AOPT) must be rotated by the solver. MAT_249/249_CRASH follow R17 (ALOC in rad, LCEF = stress-strain, METH 0-5/10/11); GLOCK/LOCKF/LCSH/SW_ETA cards = legacy form. Forming→structure: swmat::carry (RVE [table.SHEAR]: apply_rve_card); restart: State::to_hisv/from_hisv. Shell 234/249 large shear: st.fin, st.dw=W12*dt. 277 SW_KFORM 15 = COMPRO. 214/034M/234/235 (shell only) follow R17 text; 234 card "s" = SPACE; 234/235 AOPT=2 (A1,A2) in-plane axis. 036/037/039/122/133/190 plane stress only; 133 needs ALPHA1..8 (no FIT), HARD=1 or [curve.HARD]; 103 one kinematic term, R-values shell only; FLD curves in strain, not percent; GISSMO no LCREGD, DIEM uses SW_LE; swnl ignores damage (warns). State.temp set by solver; 004/106 moduli hypoelastic.

Safety: never invent card values; confidential=true cards stay off GitHub/homepage.

Verification: tests/verify.rs V01-V58 vs closed form (Gurson, soil-foam, Yoshida-Uemori vs RK4, 3D Hill, hardening, tabulated rubber 181 biaxial prediction, temperature tables 004/106/255/249, Prony+WLF 076, damage GISSMO/DIEM/081/224, YLD2000 vs Barlat2003 r-values, foam, Bauschinger, r-values, relaxation, rubber, fiber/lock, crimp, Kamal cure, Prony+WLF, shrinkage, Kozeny-Carman).
