# Starworks CAE

Starworks CAE lets Claude solve engineering analyses with Starworks solvers. You describe the part, the material and the conditions in words; Claude writes the solver input, the Starworks server computes it, and Claude reports the key numbers with a link to a result page that shows the 3D result.

## What it can solve
The connector lists the solvers that are available. They cover steady and transient heat transfer, resin cure with heat release, composite laminate damage, RTM resin filling and nonlinear structure. Material values come from the material cards in this plugin, each with its source.

## Try it
- "Solve the NAFEMS T3 heat transfer example and tell me the peak temperature."
- "100 x 100 x 10 mm epoxy plate, cure at 180 C for 2 hours. What is the peak temperature inside?"

## What this plugin contains and what it sends
- It contains text only: instructions, input-format guides, example inputs and material cards. It contains no programs and runs nothing on your computer.
- To solve, Claude sends the solver input (geometry by dimensions, mesh, material values, loads and conditions) to the Starworks CAE connector at the address in `.mcp.json`. Nothing else is sent.
- The server keeps the job and its result page for 30 days, then deletes them. It does not ask for your name or account. If you ask for a review by a person, the contact you give is stored with that job.

## Limits
- Results are computed values that no person has checked. Design decisions remain yours.
- STEP files are not read in this version; geometry is given by dimensions.
- Long jobs can hit the server's time limit.

## Terms and support
Use is free for your own work; redistribution and commercial services need agreement with Starworks. See LICENSE. Questions: https://starworks-korea.github.io/ko/contact.html
