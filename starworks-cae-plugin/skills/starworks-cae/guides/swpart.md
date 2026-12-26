### swpart — particle model builder (SPH·DEM) + sphere DEM solver (module: swpart, owner: SPH·입자 모델 스레드)
Rust (MOD-022), native + wasm (`sp_alloc`, `sp_run(ptr,len)->len`, `sp_out_ptr`, `sp_out_len`; files embedded as `@file name` … `@end`, outputs come back as `## file name` sections). No deps.
Three ways to make particles (pick by the case, all use one closed-surface inside test):
1. Lattice in a closed solid: `fill lattice dx=` (SC, `fcc`), `fill relax` (repulsive relaxation to the wall, [Zhu2021] idea) — SPH fluid/solid. Same idea as *DEFINE_SPH_MESH_BOX/SURFACE.
2. Mesh elements → particles: `fill mesh n=` (C3D4 → barycentric, C3D8 → n³ Gauss-like points, volume kept) — like Abaqus conversion / *DEFINE_DE_MESH_VOLUME / ADAPTIVE_SOLID_TO_SPH.
3. Size distribution random fill (RSA, largest first): `fill psd d50= d10= d90=` | `sigma=` | `classes=d:f,..` | `d=`, `phi=` — DEM powders. RSA jams ~0.30–0.38; densify with `dem press` or `dem settle`.
Inside test = ray parity on 3 axes with vote (3-axis ray parity vote); STL must be closed (report solid_volume to check).
DEM (port of the old Fortran dem_sphere.f90, same numbers): velocity Verlet with rotation, Hertz normal (4/3)E*√R*δ^1.5 [Hertz1882; Johnson1985b], Mindlin tangential + history + Coulomb [Mindlin1949], Tsuji damping from e [Tsuji1992], Thornton–Ning elastic-plastic with py [ThorntonNing1998], viscous γ, gravity. Walls: box (5 fixed + moving top plate, side friction `muside`) or any closed STL/primitive (`dem settle`). Binder bonds (BPM, Potyondy–Cundall incremental; Sangrós Giménez 2018 Hertz-bond): add `bond sb=<force/len³> sigc=<force/len²> [st= tauc= sigy= fb=0.24 lam=1 bzeta=0]` to `dem press`; bonds form at the end of the rest phase between pairs closer than (ri+rj)(1+fb); unbreakable bonds (sigc=0) spring the bed back on unloading, so give a strength. Electrode case: sb=1.35e5 sigc=3e4 lifts C1/C2 porosity to 0.406/0.376 (tests 0.416/0.372).
Run:
```
cargo build --release
swpart case.part outdir     # summary.txt + exported files
cargo test --release        # V1–V9
```
Input (INPUT.md; any consistent units — the old electrode case is μm·μs·pg, pressure kPa inside, MPa in reports):
```
swpart | title          seed <int>
stl <file> | box lo=x,y,z hi=x,y,z | sphere c=x,y,z r= [sub=4] | cyl r= h= [n=96]   (container)
mesh <file.inp|file.k>                       (C3D4/C3D8 or *ELEMENT_SOLID)
fill lattice|relax dx= [fcc] [gap=] [cellvol] [iters=200]
fill mesh n=<per edge> [dem]
fill psd (d50= d10= d90= | d50= sigma= | classes=d:frac,.. | d=) [dmin= dmax=] phi=0.35 [tries=] [nowall]
export k [sph|dem] [pid=1] [rho=] [file=]  |  export lammps|csv|pack [rho=] [file=]  |  export stl
dem const pack=<x y z r rho file> vel= steps= [box=60 z0=330]
dem press [pack=] model=tn|hertz p=<MPa list> vel= vpress= hset= [nrelax=25000] muside= [bond sb= sigc= fb=]
dem settle g=gx,gy,gz steps=    (inside the container surface)
   common keys: e= nu= rest= mu= py= dt= gam= skin= xt= rho= tag=
```
Outputs: `# key=value` lines (fill: n, solid_volume, particle_volume_sum, nn_mean, nn_cv, surf_gap_mean, phi_reached, d10v/d50v/d90v; dem: peakN/finalN h porosity P_plate_MPa, end P_virial_MPa), files `particles.k` (*NODE + *ELEMENT_SPH_VOLUME or *ELEMENT_DISCRETE_SPHERE mass·inertia·radius), `.data` (LAMMPS atom_style sphere), `{tag}_load.tsv` (time h porosity P_virial P_plate phase), `{tag}_final.txt`.
Limits: no SPH solver yet (export to LS-DYNA, or a later swsph); DEM spheres only (no bonds/binder, no clumps), single material, one thread, O(n) cells. Inside test needs a watertight surface. RSA cannot reach random close packing.
Verification: VERIFICATION.md — Hertz overlap 16.103 vs 16.106 nm theory, Tsuji e 0.3925/0.6161/0.9284 = old, Thornton–Ning electrode C1–C4 porosity within 0.003 of Fortran, 1.6× faster.
