### swpipe — 1D flow: pipe networks and compressible gas in a tube (module: swpipe, owner: 유동 해석도 명령만으로 하기)
Rust (MOD-014), one source for native and browser (wasm). Two solvers chosen by the input's keywords.

**Pipe network** (incompressible, steady): Darcy-Weisbach loss, friction 64/Re (Re≤2000), Colebrook (Re≥4000), linear blend between; minor loss K; pump curve H = h0(1−(Q/qmax)²); global gradient (Newton) solve [TodiniPilati1988].
**Gas tube** (1D Euler, ideal gas, constant area): finite volume HLLC + MUSCL minmod + RK2, CFL time step; walls reflect, open ends transmit.

Commands (CAD command terminal): `flow pipe …` and `flow gas …` (see the CAD flow guide). Shell:
```
cargo build --release
swpipe case.pipe outdir      # or case.gas; writes summary.txt, result.tsv (gas also hist.csv)
swpipe case.pipe             # prints the report
```
Input (INPUT.md; units: L m, D/eps mm, q L/s, p kPa gauge, h m):
```
fluid water|air|oil | fluid rho=870 mu=0.087
node R h=50            # fixed head; or p=<kPa> with z=<m>
node A q=10 z=2        # q = demand taken OUT (L/s)
pipe P1 R A L=300 D=200 [eps=0.0015] [K=0]
valve V1 A B D=50 K=2  # loss K only
pump PU S M h0=30 qmax=20
```
Gas: `gas gamma=1.4` · `tube L=1 n=400` · `split x=0.5` · `state left rho= u= p=` · `state right …` · `bc left open|wall right open|wall` · `tend 0.2` · `out n=4` (SI).

Outputs: report text = `#` summary lines (converged, iterations, node imbalance, loop head error / mass, energy, L1 vs exact), then `[nodes]` (head_m, p_kPa) and `[links]` (Q_Ls, v_ms, Re, f, head_loss_m, regime) or the gas table (x, rho, u, p, Mach).
Check: network "converged true", imbalance < 1e-9 L/s; gas mass relative change < 1e-12 with open/wall ends and no inflow.

Limits (tell the user): steady network only (no water hammer / transients yet); no check valves or pressure-reducing valves; transition 2000–4000 is a linear blend (EPANET uses a cubic); gas tube has constant area, no friction or heat transfer, no nozzle yet; gas is 1st order at shocks.
Verification: VERIFICATION.md V1–V7 (Hagen–Poiseuille 1e-9, Colebrook residual 1e-10, Moody value, parallel K split, pump–pipe, two-loop network = Hardy Cross 1e-9, Sod p* u* = Toro table 4.3, L1 converging).
