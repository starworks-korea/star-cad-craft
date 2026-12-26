### swflow3d — Rust 3D incompressible unstructured finite-volume flow: moving mesh (ALE), remesh, MRF, sliding mesh, 0D/1D combustion (module: swflow3d, owner: 3D 유동·이동 격자·회전 풀기)
One Rust crate, native + wasm (browser, 1 core). No Fortran, no Python at run time.

Build: `cargo build --release` → `swflow3d`, `swreact`. Browser: `cargo build --release --target wasm32-unknown-unknown --lib` → swflow3d.wasm (exports f3_run, f3_react, f3_add_file, f3_nfiles/name/data/log).
```
swflow3d case.f3d outdir    # exit 0 done, 2 input error, 3 diverged/failed
swreact  case.rx  outdir    # combustion: ignition (0D), flame (1D)
```
Input .f3d, one command per line, SI units (full list INPUT.md):
- `mesh box x0 x1 y0 y1 z0 z1 nx ny nz [gx= gy= gz= grade=both]` patches xmin..zmax
- `mesh annulus ri ro nr nt z0 z1 nz [split=rs] [gr=]` patches inner outer zmin zmax (+ slide_in slide_out, zones inner/outer)
- `mesh cylinder D Ro nr nt z0 z1 nz [cx= cy= gr=]` O-grid, patches cyl far zmin zmax
- `mesh gmsh file.msh [scale=]` Gmsh 2.2 ASCII; Physical surface names = patches, Physical volume = zones
- `fluid rho= mu=` · `bc <patch> wall [u=] [w=ωx,ωy,ωz o=] | inlet u= | outlet p= | symmetry | slide <partner>`
- `zone <zone|all> mrf w= o= [rmax=]` rotating frame (absolute-velocity form)
- `motion <patch> osc a= f= | vel u= | rotate w= o=` · `motion zone <zone> rotate w= o=` (sliding mesh)
- `meshmotion blend r1= r2= | laplace k=` · `remesh q=` (regenerate generator mesh when min V/V0 < q, map fields)
- `scheme lud|upwind` · `time euler|bdf2` · `init u=`
- `solve steady iter= tol= au= ap=` (SIMPLE) | `solve transient dt= t= [co=] npiso=` (PISO) · `nonorth=`
- `probe name x,y,z` · `force <patch> [o=]` · `line name a b n=` · `write every=N`
Quasi-2D: 1 cell thick, `bc zmin symmetry`, `bc zmax symmetry`.

Order: mesh → fluid → bc → (zone/motion/meshmotion/remesh) → solve → probe/force/line.

Outputs (outdir): summary.txt (key=value: ncell, res_*, divmax, Co, u_max_ms, p_min/max_Pa, force_*, probe_*, remesh_count, gcl_err_rel, status), history.csv (iter,t_s,dt_s,Co,res_u,res_v,res_w,res_p,divmax,F<patch>x_N..,M<patch>z_Nm,ncell), probes.csv, line_<name>.csv (s,x,y,z,u,v,w,p), result.vtk (cell U,p,zone), frame_NNNN.vtk, log.txt. p is in Pa (rho*kinematic).
CAD: `flow3d …` passes these lines; result words get/path/hist/balance/write as in 2D flow.

swreact .rx: `mech A= Ea_kcal= ord_f= ord_o= Q= cp=` · `ignition T0= p= phi=` · `flame Tu= p= phi= L= n= t= dt=`. One-step CH4-air, Le=1, constant cp. Default A is calibrated to GRI-Mech 3.0 flame speed at φ=1; ignition delay with it is ~80x too short — use for flames, not ignition.

Limits: incompressible, laminar (no turbulence model yet), single phase. Sliding interface must be a cylinder about z through origin. Remesh only for generator meshes (box, cylinder). Sliding mesh: keep rotation per step ≤ ~1/3 cell. Browser: ~1.85 KB/cell; 262k cells = 481 MB, 1 s per SIMPLE iteration (wasm ≈1.5x native).

Trust: always read summary `trust=ok|check|bad` + `trust_notes` (NaN, inverted cells, nonorth >70/85°, steady residual vs tol, Co>2, Re>2000 = laminar only, GCL, cell count) and tell the user in plain words; status=done alone is not enough. Diverged → smaller dt, au=0.5 ap=0.2, upwind. Suggest doubling cells to check mesh effect.

Verification (VERIFICATION.md, verify/run_all.sh): cavity Re100 64² u_min −0.2135 (ref −0.2140); duct fRe 56.90 extrapolated (56.91); piston ALE+remesh force 0.5 %; oscillating cylinder Cd/Ci 2.02/1.49 (Dütsch 2.09/1.45); Taylor–Couette torque −0.8 % (wall, MRF), sliding −0.35 %.
