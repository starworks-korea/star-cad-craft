### swrtm — RTM / infusion resin filling of shells or thick 3D parts, Darcy flow (module: swrtm, owner: 수지 채움 RTM·인퓨전 풀기)
Rust (MOD-020), native + wasm (`rt_alloc`, `rt_run(ptr,len)->len`, `rt_out_ptr`, `rt_out_len`). No deps.
Darcy resin flow through a fibre preform (shell triangles + thickness): ∇·((h/μ)K∇p) = storage [Darcy1856], K = in-plane anisotropic (K1, K2, angle). CV/FEM front tracking, node pore volume ΣAhφ/3 [BruschkeAdvani1990]. Regions cut off from vents hold trapped air (pV = const [Boyle1662]) → dry spot.
Cure: node α upwind CV transport + Kamal reaction [Kamal1973; Cole1991], element μ(α,T) Castro–Macosko [CastroMacosko1982] (SW_042 cards, = swcomp); front resin (first injected) integrated separately; stops "resin gelled before fill".
Vacuum bag: σ = p_bag − p [Terzaghi1943], Vf(σ) = VF0(σ/P0)^BB (SW_041), h = c/Vf, K(Vf) (SW_040 form), backward-Euler storage dV/dp [Correia2005]; `postfill`: same storage with all nodes wet, vents (+ open inlet) fixed, secant-conservative. Distribution medium: extra layer (h, K, φ) in parallel with the preform (shell).
Thick 3D (`solid`): shell = tool face extruded along normals into N preform (+ M medium) layers, wedge → 3 tets [Dompierre1999]; 3×3 K = K1·K2 in plane + K3 normal; P1 CV/FEM. Gives the medium/bottom lead-lag (`lead_lag_*`).

Run:
```
cargo build --release
swrtm case.rtm outdir   # summary.txt nodes.tsv hist.tsv judge.txt report.txt
cargo test --release    # V1–V22
```
Input (INPUT.md; mm, m² or card mm², Pa.s, bar ABSOLUTE, cm3/s). Mesh lines as MOD-016 swshell:
```
rtm <title>
mesh rect l= w= nx= ny= | disk r= n= | cyl r= l= ang= nx= ny= | annulus r0= r= nr=   (or node/tri/quad)
thick 4    vf 0.52    resin mu=0.1
perm k1=<m2> [k2=] [ang=] [dir=]  |  perm ka1= kb1= ka2= kb2= (mm², K(Vf))  |  perm card=<toml>
region x|y|z lo hi [h= vf= k1= k2= ka1=.. ang=]
inlet line x=0 p=3 | inlet x= y= [r=] p=<bar abs> | inlet ... q=<cm3/s>
vent line x=500 [p=1] | vent x= y= p=0.05
cure default | cure card=RES-*.toml | cure A2= E2= M= N= AMU=<MPa.s> EMU= AGEL= VA= VB=
temp mold=60 | temp file=field.csv (swtherm x y z T) | tpoint x y z T    alpha0 0
bag [p=1] [card=COMPACT-*.toml | vf0= p0= bb= vfmax= smin=]     (thick·vf = fibre content)
postfill [inlet=closed|open] [tmax=s] [tol=0.01]   (bag only: after fill resin bleeds to vents)
medium h=<mm> k=<m2> [phi=0.8] [x|y|z lo hi]
solid layers=8 [mlayers=2]   perm ... k3=<m2> | k3r=<K3/K2>   inlet|vent ... side=all|top|bottom
pamb 1   pmax <bar>   probe x= y=   steps 1000   tmax <s>
```
Defaults: thickness 3 mm, Vf 0.52, μ 0.1, perm card PERM-GLASS-NCF-444-BENCH, inlet 3 bar, vent 1 bar; `cure` alone = RES-OLIN-AIRSTONE-780E at 60 °C; `bag` alone = COMPACT-GLASS-NCF-444-WET, Vf at full vacuum; solid K3 = K2/10, side=all. Defaults listed in the judgement.
Outputs: `# key=value` (status, trust, fill_time_s, filled_frac, p_inlet_max_bar, volume_error, last_filled, dry_spots, cure keys gel_time_s fill_to_gel gelled, bag_bar thick_min/max_mm resin_volume_mm3, solid, lead_lag_max_s lead_lag_mean_s top/bottom_filled_frac_t_half, micro_voids, postfill t_eq_s bled_mm3 thick_fill_*_mm thick_end_*_mm vf_end_*), `## nodes` (id x_mm y_mm z_mm t_fill_s p_end_MPa p_max_MPa fill_frac dry alpha T eta_mpas h_mm vf layer — swtherm *SW_INITIAL_STATE reads it), `## hist`, `## judge` (Korean verdict).
Trust: bad = stopped or volume error > 5 %; check = error > 1 %, < 10 elements inlet→last, pore Re > 1, or defaults used.
Limits: T fixed during filling, no compaction hysteresis, `bag` shell only, no capillary voids. Shell 11k nodes ≈ 16 s native, 26 s wasm; 3D 3.5k nodes/16.5k tets 5.6 s / 6.9 s (3D steps cap: fill up to 1 % short, `steps 0` exact).
Verification: VERIFICATION.md (1D 0.001 %, radial −0.27 %, Boyle 0.7 %, cure pressure 0.73 %, gel time 0.27 %, medium 0.002 %, bag vs separate 1D solver 0.8 %, through-thickness 0.13 %, 3D in-plane 0.02 %, 3D+medium 0.006 %, lead-lag vs x–z section shell −0.4 %, bleeding t_eq vs separate 1D solver +1.3 %).
