### swstep — read a STEP file, list its faces, make an analysis mesh with one set per face (tool: swstep, owner: 외부 AI 연결 스레드)
Use it when the user gives a CAD file (.step/.stp). It does not solve; it prepares the mesh and face sets for the solvers that read LS-DYNA style `.k` (swtherm, swdyna).

```
swstep faces part.step                      # bodies, bounding box, face table
swstep faces part.step --pick bottom        # only matching faces; last line "# 고른 면 N개: ids"; exit 1 if none
swstep mesh  part.step --h 4 -o mesh.k      # tetra mesh; --scale 0.001 writes metres; --maxel 400000
swstep demo  block|plate-hole|bracket > x.step
```
Face table columns: `id body kind area cx cy cz nx ny nz radius tags`. kind = plane | cylinder | curved. For a plane nx ny nz is the outward normal, for a cylinder the axis. tags: xmin xmax ymin ymax zmin zmax (the whole face lies on that side of the model box), hole / outer-cyl.
Lengths are mm as read from the STEP (its units are converted). Face ids are the same in `faces` and `mesh`.

Pick words (comma = all must hold): `xmin xmax ymin ymax zmin(=bottom) zmax(=top) plane cyl curved hole outer-cyl n=x,y,z r=radius near=x,y,z largest smallest id=3+7 body=1`.
Turning the user's words into a pick: "아랫면/바닥" → `bottom`; "윗면" → `top`; "구멍 안쪽" → `hole` (add `r=5` or `near=x,y,z` when there are several); "왼쪽/오른쪽/앞/뒤" → ask which axis, or show the table and let the user choose; "가장 큰 면" → `largest`. If a pick returns several faces and the user meant one, show them (id, area, centre) and ask. Never guess a face silently: state the chosen ids, their area and centre before solving.

`mesh` output (`mesh.k`): `*NODE`, `*ELEMENT_SOLID` (tetra as N4 repeated, PID = body number), and for every face a `*SET_NODE_LIST_TITLE` and a `*SET_SEGMENT_TITLE`, both with SID = face id. It has no `*PART`, material, loads or `*END`: append them.
```
swstep mesh part.step --h 4 --scale 0.001 -o mesh.k     # SI deck
B=$(swstep faces part.step --pick bottom | tail -1 | sed 's/.*: //')
{ cat mesh.k; cat <<'K'; } | sed "s/@B@/$B/" > case.k
*PART
part
1,0,0,0,0,0,0,1
*MAT_THERMAL_ISOTROPIC
1,7850.0
460.0,52.0
*BOUNDARY_TEMPERATURE_SET
@B@,0,150.0
*CONTROL_THERMAL_SOLVER
0,0,0
0,0,0.0,1e-12
*END
K
swtherm run case.k out
```
Temperature on a face uses its node set (`*BOUNDARY_TEMPERATURE_SET`), convection and flux use its segment set (`*BOUNDARY_CONVECTION_SET`, `*BOUNDARY_FLUX_SET`). One condition line per face id.

Mesh size: start with `--h` ≈ smallest wall thickness / 2 to 3; the report line gives nodes, elements, minimum quality and volume. Compare the volume with the CAD volume if the user knows it. Faces smaller than the mesh size can end up without elements (listed as a warning): lower `--h`.
Limits: solids only (open surface bodies are skipped); several bodies are meshed separately with no shared nodes (no contact between them); linear tetrahedra only; no local refinement from the command line yet; assemblies are flattened; IGES and STL are not read. Checked on prism solids written by the Starworks STEP writer (block, plate with hole, bracket): block with 150 ℃ bottom and convection top gives 147.5476 ℃ on top vs 147.5472 ℃ exact.
