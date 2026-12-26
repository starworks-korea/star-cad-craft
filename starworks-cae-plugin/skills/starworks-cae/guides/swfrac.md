### swfrac — composite fracture & energy absorption: cohesive delamination and ply progressive damage (module: swfrac, owner: 복합소재 파괴·에너지 흡수 해석하기)
Rust (MOD-018) 0.3.4. Three paths, chosen by the deck:
1. `*SPECIMEN` (0.2, delamination): DCB/ENF/MMB two-arm 2D plane-stress orthotropic arms (QM6) + mixed-mode bilinear cohesive law (Camanho–Dávila 2002, B-K), crack-face contact, load-factor arc-length, energy balance. Decks: verification/peek_mixed/*.frac.
2. `*DCB` (0.1, one arm, mode I only, kept for V1).
3. `*OHT` / `*LAYUP` (0.3, ply damage): membrane laminate (symmetric, in-plane load), Q4 2x2, per-ply Hashin 2D initiation on effective stress, crack-band energy regularization (Lc = sqrt(area)), exponential (default) or linear softening, Matzenmiller damaged stiffness. Explicit central difference (default): a linear static solve finds first-damage load, the run starts at 0.9 of it with a quasi-static velocity field, then constant slow velocity (SLOW=0.1). `*IMPLICIT` = secant + viscous regularisation (slow, viscosity-sensitive; not recommended).

Shell:
```
cargo build --release
swfrac case.frac outdir   # summary.txt, curve.csv, (crack.csv | damage.csv+damage.svg), run_record.toml
cargo test --release      # V1, V2, unnotched V3b, crack-band energy unit test
```
Ply deck (mm, MPa, N/mm; defaults = IM7/8552, Camanho 2007):
```
*OHT D=6 W=36 L=72          # D=0 -> unnotched strip
*MESH H=0.25                # band element size (default D/24 in [0.2,0.5])
*LAYUP 90 0.25 0 0.25 45 0.25 -45 0.25    # angle, thickness fraction
*PLY E1= E2= G12= NU12=
*STRENGTH XT= XC= YT= YC= SL= ST=          # use in-situ YT, SL
*FRACTURE GFT= GFC= GMT= GMC= GSH=         # G1+, G1-, G2+, G2-, G6
*SOFT EXP|LIN [FXT=0.25 FGT=0.15]  # bilinear fiber tension (fiber break + pull-out)
*NONLOCAL R=0.5            # use WITH bilinear: nonlocal fiber strain, band L=2R (mesh-independent; H must be < R)
*CRITERION HASHIN|LARC         # LaRC03: matrix fracture plane + fiber kinking (default Hashin)
*LOAD COMP                  # compression (explicit only)
*EXPLICIT SLOW=0.1 START=0.9 RHO=1.59e-9
*COMPARE EXP= REF=
```
Read summary.txt: sigma_max (gross remote stress P/W), first_damage_static, band_limit_mm (element must be smaller than fiber limit; matrix limit is usually exceeded -> matrix fails brittle, reported as elems_over_matrix_band), kinetic_over_W (should be small at the peak; lower SLOW if peak moves >2 %).

Material values: take from composite cards (SW_020 fields XT XC YT YC SC, GXT GXC GYT GYC GSL; MAT_138 for cohesive). Do not invent; say "assumed" for missing G2- (default 1.31).

WARNING (always tell the user): ply-damage strengths are NOT design values. Plain *SOFT EXP: open-hole tension 15-33 % ABOVE tests. Recommended set (bilinear + *NONLOCAL, verification/oht_im7_nl): -6..+15 % vs tests, within 7 % of published CDM, but FXT/FGT/R were fitted on ONE case (IM7/8552 D=6); refit for other materials/layups. Use for trends/comparisons only.
Limits (tell the user): 2D only (delamination specimens; membrane laminates without bending or delamination between plies); linear elastic shear (no shear plasticity); nonlocal only for fiber tension; one in-situ strength for all plies; explicit peak depends a little on SLOW (D=6: 513 vs 508 MPa at 0.1 vs 0.03).
Verification: V1 T300 DCB (54.60 N vs LEFM 54.44 N); V2 AS4/PEEK DCB/MMB/ENF within 4 % of corrected LEFM; V3 IM7/8552 QI unnotched 891 MPa vs test 845 (+5 %); OHT D=2..10 mm +15..+33 % vs tests (size effect captured; see VERIFICATION.md).
CAD: `frac` text command runs swfrac.wasm (run_text; report starts with ## warning). Browser = one thread: keep ply cases small.
Next: faster LaRC matrix-compression search, open-hole compression V4, move ply damage into swmat, crush tube SEA with swdyna (explicit path ready), port cohesive + ply damage into swnl (element 8 COH2D4, energy.csv wd).
