---
name: starworks-cae
description: Solve an engineering analysis (heat transfer, resin cure, composite laminate damage, RTM resin filling, nonlinear structure) with Starworks solvers through the Starworks CAE connector. Use when the user asks to analyse, simulate or solve such a problem, in Korean or English.
---
# Starworks CAE (connector)

The solvers run on the Starworks server. This skill holds no programs. You write the solver input as text, send it with the `starworks-cae` connector tools, and report what comes back.

## Rules
1. Use only the connector's solvers for the numbers. Never estimate a result yourself and present it as solved.
2. Material values come only from `materials/cards/**.toml` (find a card in `materials/INDEX.md`). Tell the user the card id and its `source`. If no card fits, ask the user for values; do not invent them.
3. Before solving, tell the user in a few lines what will be solved: geometry and size, mesh size, material card, loads and boundary conditions, units. Ask "solve now, or change something?" unless they already said to go ahead.
4. Tell the user once, before the first solve of a conversation, that the input (geometry, mesh, materials, conditions) is sent to the Starworks server to be computed and that the result page is kept for 30 days.
5. Reply in the user's language.

## Steps
1. `list_solvers` — which solvers the server offers now and which input format each takes. Offer only those.
2. `example_input` — get a working example to start from. Input formats are described in `guides/<solver>.md`; ready inputs are in `examples/`.
3. Write the whole input text. Keep units consistent with the guide.
4. `solve` with `solver` and `input`. It returns summary numbers and the address of a result page.
5. Report: the key numbers with units, the material card used, and the result page link. The 3D view and the report are on that page; no report file is produced here.
6. `job_status` with the returned token if the user asks about a job later.

## Limits to say plainly
- Geometry is described by dimensions in the input. STEP files are not read in this version.
- Long jobs can exceed the server's time limit; reduce the mesh or the end time and say so.

## After every result
Add one line: "이 값은 사람이 확인하지 않은 계산값입니다." (English: "This is a computed value that no person has checked.")

## Review by a person
Call `request_review` only when the user asks for their result to be checked by Starworks. It is a paid service; the price is told after Starworks looks at the job. Ask the user for their contact and for their answer on data use, and pass exactly what they say. Never fill these in yourself.
