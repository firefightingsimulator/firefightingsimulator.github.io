# Codex project guide

## Project

This is a static, browser-based Three.js r128 simulator. `index.html` contains the scene, interface, controls and simulation loop. `vehicle-config.js` contains shared reference data and simplified vehicle parameters. The local Three.js runtime is in `three.min.js`.

## Working in the repository

- Read `README.md` and the relevant files in `resource/` before changing vehicle details.
- Treat the Z8 data sheet as the source for Z8 dimensions and specifications. The Z-Class brochure describes the broader family and optional equipment. Record page numbers and label visual estimates or simplified behavior.
- Keep the website usable as static files. Load local scripts in dependency order and preserve desktop and touch controls.
- Keep model dimensions and simulation constants in `vehicle-config.js` where practical. Update documentation and tests when changing them.
- Preserve third-party license notices and existing resource PDFs. Avoid committing temporary renders or generated test output.

## Validation

- Run `npm test` with Node.js 20 or newer. The tests use Node's built-in test runner and need no package installation.
- Run `npm run dev` with Python available, then open `http://localhost:8000` for visual checks.
- After model changes, check the chase and cab views, wheel placement, livery switching, driving and a narrow touch layout in a WebGL browser when available.
- Report checks that could not be completed. The simulator is an illustrative experience and is unsuitable for operational training.
