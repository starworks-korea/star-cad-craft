### swsph — SPH solid impact, plasticity, fracture and water·resin flow (module: MOD-023, owner: SPH·입자 모델 thread)
SPH solid dynamics for impact, plasticity and fracture, plus weakly compressible fluid (water, viscous resin). One command per line (INPUT.md), SI or any consistent units.

Method: cubic-spline SPH, h = 1.3 dx [Monaghan1992]; continuity + momentum with σ_i/ρ_i² + σ_j/ρ_j² [LiberskyPetschek1990]; Monaghan artificial viscosity (α 1, β 2); Gray artificial stress (ε 0.3, n 4) against tensile instability [Gray2001]; Jaumann deviatoric rate + J2 radial return with linear hardening; EOS linear K(ρ/ρ0−1) or Mie–Grüneisen; failure by plastic strain `epsf` or tensile pressure `pcut` (spall) → particle keeps compression only. Two-stage midpoint time integration, Δt = cfl·h/(cL+|v|). Walls = mirror particles (frictionless, push only); `sym` walls also carry tension (symmetry planes).

```
swsph | title
tag <name>
dx <spacing>
opt h=1.3 cfl=0.3 av=1,2 as=0.3 [delta=]          # fluids: av=0.05,0 as=0 delta=0.1
mat <id> rho= e= nu= [sy= hard= epsf= pcut=] [eos=mg c0= s= g0=]
fluid <id> rho= c0= [gamma=7] [mu=Pa·s]            # Tait EOS, laminar viscosity [Monaghan1994, Morris1997]; c0 >= 10 x max speed
gravity gx,gy,gz
cyl part= mat= r= h= [c=x,y,z] [v=vx,vy,vz]       # axis z
block part= mat= lo=x,y,z hi=x,y,z [v=]
csv <swpart export csv> part= mat= [v=]           # particles from CAD solids (particle fill … export csv)
hydrostatic zs=<free surface>                      # after the shapes: hydrostatic initial pressure
wall n=nx,ny,nz d= [sym|noslip]
run t=<end> [hist=200]
```
Outputs: `# end length shortening widening max_ep damaged`, `# energy KE IE total (start)`, `# wall1 max_force`, `# damaged_z0 from to`; files `{tag}_hist.tsv`, `{tag}_final.csv`.

Check before reporting: energy total (KE + IE + PE) vs start (should not grow; 0.2.0 Taylor 1.0006), at least 8 particles across the thinnest part, compare two dx. Wall force from ghosts underestimates near corners; use the momentum column (−dP/dt) for impact force.
Verification (VERIFICATION.md): S1 1D bar impact force 5,892 vs 5,831 N, contact 15.6 vs 15.75 μs; S2 Taylor copper rod vs Abaqus benchmark; S3 spall plane 2.05 mm vs 2.0 mm; F1 hydrostatic bottom pressure 0.991; F2 dam-break front speed v/sqrt(gH) 1.50 vs experiments 1.48–1.69; F3 viscous spreading vs Huppert 1982.
Limits: weakly compressible fluid (pressure ripples, wall1_force reads low — use particle p), constant h (no adaptive), one wall type (plane), no contact between separate bodies other than SPH continuum (same-material bodies stick), no friction, single thread.
