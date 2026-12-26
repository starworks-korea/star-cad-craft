### swtherm — 3D transient/steady heat conduction with mold-contact heat transfer and resin cure exotherm (module: swtherm, owner: 열전달·경화 해석 솔버 만들기)
Rust (MOD-011), one source for native and browser (wasm). Input is an LS-DYNA style keyword deck (.k), see INPUT.md.

What: hex8/tet4 Galerkin conduction, lumped capacity, θ time stepping (TIP 0.5 CN / 1 backward Euler), diagonal-PCG, Picard for temperature-dependent k/c and cure. Interface heat transfer between non-matching meshes is integrated face-to-face (mortar style), h = H0 (gap ≤ LMIN), K/gap (≤ LMAX), else 0. Cure: per-node degree of cure α from swcomp SW_042 kinetics (Kamal + diffusion), heat Q = ρr·Vr·HR·Δα/Δt (energy exact).

Commands (shell; the CAD command terminal wraps the same words):
```
cargo build --release
swtherm demo nafems-t3|nafems-t4|cure-plate > case.k   # start from an example
swtherm check case.k            # show the conditions only — show these to the user before solving
swtherm run case.k out/         # summary.txt history.tsv field.csv result.vtk run_record.toml
swtherm get out/ T 0.6 0.2 0    # value at nearest node; columns T alpha T_peak t_peak eps_th eps_cure; or `max`/`min`
```
wasm: st_alloc, st_run(ptr,len) → report text, st_check, st_out_ptr/len. In wasm the material library is not on disk: put cure cards inline with `*SW_CARD` (TOML text).

Order: geometry (*NODE, *ELEMENT_SOLID, *PART with TMID) → sets → *MAT_THERMAL_* or *SW_THERMAL_CARD → *INITIAL_TEMPERATURE → boundaries → *SW_CURE (card model SW_042, or MAT_277 with K1 C1 K2 C2 M N QCURE) / *SW_THERMAL_CONTACT (H0<0 = curve h(pressure); 8th field FRAC = slave share of friction heat) / *SW_CONTACT_STATE (swnl contact.csv path: gap, p, tau·v per slave node) → *CONTROL_*. Temperatures in °C. Units must be consistent; *SW_UNITS (mm-t-s default, si) only converts library card values. In mm-t-s: k W/mK is the same number, c J/kgK ×1e6, h W/m²K ×1e-3, ρ t/mm³.

Resin-fill hand-off: `*SW_INITIAL_STATE` + a path (or inline table) with columns x y z [T] [alpha] — e.g. swrtm nodes.tsv — sets T and α of cure-part nodes from the nearest point (fill end = cure start).

Outputs: report `#` lines (steps, picard_max, cg_res, T range, T_peak, cure heat vs stored heat, α range per cure part), `[history]` table (*DATABASE_HISTORY_NODE at *DATABASE_TPRINT DT), field.csv per node (T, alpha, T_peak, t_peak, eps_th = ALPHA(T−TREF), eps_cure = −Vr·VSH/3·Δα, eta_mpas resin viscosity, tg; per-axis eps1-3 + a1, a2 when *SW_EXPANSION has ALPHA2 ALPHA3 CS1-3 AGEL, axes from *SW_EXPANSION_AXES PID 1 P A = cylindrical hoop/axial/radial, else ortho thermal axes; those nodes get eps_th = eps_cure = 0) → swnl **SW EIGENSTRAIN, resin flow; VTK (temperature, degree_of_cure, peak_temperature).

Checks: cg_res < CGTOL; with cure, "경화 발열 합" ≈ heat stored when the part is insulated; picard warnings in `# 주의`. Mesh: at least 3 elements through a laminate thickness; time step ≤ ~1 % of gel time for fast resins.

Spring-in by cure stage: `swtherm pid deck.pid [out]` (`demo pid-ersoy`): 2D gen. plane strain arc+flanges, rubbery→glassy path-dependent C, tool friction min(μP,τmax), z held on tool. P1–P5: AS4/8552 1–4 mm within −10…+9 %. *SW_PID_CURE builds stages from history.tsv (gel α≥AGEL, vitrification Tg≥T). wasm st_pid/st_demo; CAD `therm …`.
Limits: conduction only — no radiation, no advection, no latent heat (TLAT/HLAT ignored), no wedge/pyramid; structural solve in swnl (MOD-013). Card field order checked against R17 (2026-06-11). *BOUNDARY_FLUX uses the LS-DYNA sign: negative = heat INTO the body. PCG tolerance = *CONTROL_THERMAL_SOLVER card 2 RELTOL.
Safety: customer part names/geometry never go into examples or this repo.
Verification: VERIFICATION.md V1–V13 (NAFEMS T3 80 cells 36.59 (demo 20: 36.42) vs 36.60, T4 18.247 vs 18.25, Fourier, Heisler, contact series resistance exact on non-matching meshes, orthotropic and tet patch tests, adiabatic cure energy exact).
