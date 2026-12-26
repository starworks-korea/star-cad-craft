### swshell — shell (midplane) injection filling (module: swshell, owner: 유동 해석도 명령만으로 하기)
Rust (MOD-016), one source for native and browser (wasm `sh_alloc`, `sh_run(ptr,len)->len`, `sh_out_ptr`, `sh_out_len`).
Isothermal Hele-Shaw filling of a thin part described by its midplane triangles + thickness [HieberShen1980]: ∇·(S∇p)=0 in the filled region, S = ∫z²/η dz, p = 0 at the melt front. Control-volume FEM front tracking [WangHieberWang1986]. Curved shells are fine (each element uses its own plane).

Commands (CAD command terminal): `flow shell …` (see the CAD flow guide). Shell:
```
cargo build --release
swshell case.shell outdir    # writes summary.txt, nodes.tsv, hist.tsv
swshell case.shell           # prints the report
```
Input (INPUT.md; units: mm, cm3/s, Pa.s, Pa, degC, T* in K, MPa):
```
shell <title>
mesh disk r=50 n=25 | mesh rect l=100 w=20 nx=50 ny=4 | mesh cyl r=10 l=100 ang=180 nx= ny=
node <id> x y z  /  tri <id> n1 n2 n3 [h=]  /  quad <id> n1 n2 n3 n4 [h=]
thick 2                       # default thickness mm; region x 50 100 h=1 sets a band
gate node=<id> q=<cm3/s> | gate x= y= z= q= | gate line x=0 q=   (line gate split by edge length)
visc newton eta= | visc power m= n= | visc cross n= tau= (eta0= | d1= a1= a2= tstar=<K>) + melt t=<degC>
pmax <MPa>   probe x= y= z=   steps 1000 (0 = exact one node at a time)   ftol 1e-6   tol 1e-4
```
Outputs: `# key=value` lines (status, fill_time_s, filled_frac, p_gate_99pct_MPa = V/P switch pressure, p_gate_max_MPa incl. end-of-fill rise, volume_error, steps, probes), `## nodes` (id x y z t_fill_s p_end_MPa p_max_MPa), `## hist` (t_s p_gate_MPa vol_mm3 filled_frac vin_mm3).
Check: status=filled, |volume_error| < 1e-2 (exact mode 1e-9), fill_time_s ≈ volume/flow.

Limits (tell the user): isothermal (melt temperature only; no cooling, frozen layer, or packing); no pressure dependence of viscosity (D3); no fountain-flow or inertia; flow-rate gates only (no pressure-controlled gate yet); vents are not modelled — every node is assumed vented (no air-trap pressure); no fibre orientation or warpage. Triangles only (quads split). A part mesh must be one connected piece.
RTM / infusion (Darcy, permeability tensor, porosity, pressure inlet) is a separate module: MOD-019 swrtm (same mesh lines and result layout).
Verification: VERIFICATION.md V1–V9 (radial disk Newtonian Δp 0.002 %, line-gated plate p = 12ηQL/(Wh³) exact, power-law disk 0.13 %, thickness step exact, curved = flat 0.2 %, Cross-WLF vs 1D slit 0.002 %, short shot and input errors).
