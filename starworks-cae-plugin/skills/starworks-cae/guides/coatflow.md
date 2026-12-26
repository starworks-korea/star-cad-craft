### coatflow — instant lubrication-theory film thickness for knife/slot coating, and .flw input builder for swx_flow2d (module: coatflow, owner: T-슬롯 다이 코팅 유동 해석 모델 넣기)
Rust (MOD-003). Same code is compiled to wasm inside the CAD (basic module); native build for PC/server.

Commands (shell):
```
cargo build --release
coatflow table setup.txt          # csv: T, U, eta, shear rate, film thickness
coatflow json  setup.txt          # one condition as JSON (same as the CAD instant result)
coatflow build setup.txt case.flw # input for swx_flow2d
coatflow stats setup.txt
```
Append `key=value` to override setup lines, e.g. `U_mpm=5 T=65`. setup.txt format: see ../MOD-002_swx_flow2d/AI_GUIDE.md.

Limits (say so to the user): lubrication theory only (thin gap, no meniscus pressure yet); resin presets are assumed values unless taken from a material card with a source.
