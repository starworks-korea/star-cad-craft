# Starworks CAE

Starworks CAE lets Claude run real engineering solvers instead of writing its own approximate code. Ask in plain words and Claude prepares the input, runs the bundled solver, and shows the numbers and a picture.

## What it does
- Reads a STEP part, makes an analysis mesh, and finds faces from words such as "bottom face" or "inside the hole".
- Heat transfer, tool contact heat and resin cure exotherm.
- Composite laminate damage and delamination, unit-cell homogenisation.
- RTM and infusion resin filling, injection shell flow, pipe flow.
- Nonlinear structure, explicit dynamics, particles (SPH, DEM), electromagnetics, basic material property calculations.
- About 200 material cards with their sources (standards, handbooks, papers, or stated assumptions).

## Try it
- "Solve the heat transfer example nafems-t3 with Starworks CAE and show the picture."
- Attach a STEP file: "Hold the bottom face at 150 °C, cool the top face by air convection, and solve the temperature."
- "Run the composite unnotched tension example."

## What it runs, and where
The skill contains compiled command-line programs for Linux x86-64 in `skills/starworks-cae/bin/linux-x64/`. Claude copies them to a temporary folder in its own code-execution sandbox and runs them there on the files of the current chat. The programs read input files and write result files. They do not open network connections, do not send data anywhere, and do not read credentials or files outside the working folder. Nothing is installed on your computer. The source code of the solvers is not included.

It works where Claude can run Linux programs (claude.ai chats with code execution, Cowork, Claude Code on Linux x86-64). It does not run on macOS or Windows local sessions.

## Limits
Solids only for STEP, separate bodies are not joined, no IGES or STL. Results are computed values that no person has checked; confirm by test before real design use.

## Data and privacy
The plugin collects no personal data and has no server. Everything stays in the chat's sandbox.

## Terms
See `LICENSE`: free for your own direct use; redistribution, bundling into products and paid analysis services need an agreement with Starworks; no reverse engineering; no warranty. Third-party licences: `skills/starworks-cae/THIRD_PARTY_NOTICES.md`.

## Support
https://starworks-korea.github.io/ko/contact.html
