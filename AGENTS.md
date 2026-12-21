# Codex project guide

## Project

This is a static, browser-based Three.js r128 simulator. `index.html` contains scene assembly, interface, controls and the simulation loop. `vehicle-config.js` contains shared Z8 reference data and simplified driving parameters. `airport-assets.js` provides reusable terminal, boarding-bridge and ground-support models and a product catalog. The local Three.js runtime is in `three.min.js`.

`aircraft-model.js` provides the anonymous passenger-aircraft geometry and color schemes.

## Working in the repository

- Read `README.md` and the relevant files in `resource/` before changing vehicle details.
- Treat the Z8 data sheet as the source for Z8 dimensions and specifications. The Z-Class brochure describes the broader family and optional equipment. Record page numbers and label visual estimates or simplified behavior.
- Keep the website usable as static files. Load local scripts in dependency order and preserve desktop and touch controls.
- Keep model dimensions and simulation constants in `vehicle-config.js` where practical. Update documentation and tests when changing them.
- Use the airport asset catalog and ground-vehicle registration interface for new scenery models. Keep independent bridge state and label schematic motion as illustrative.
- Treat the CIMC Tianda brochure as a product overview. Document source pages and distinguish generic scenery from verified product dimensions.
- Keep aircraft free of real airline and aircraft-manufacturer names, logos and registrations. Use the shared aircraft factory and abstract palettes.
- Preserve third-party license notices and existing resource PDFs. Avoid committing temporary renders or generated test output.

## Validation

- Run `npm test` with Node.js 20 or newer. The tests use Node's built-in test runner and need no package installation.
- Run `npm run dev` with Python available, then open `http://localhost:8000` for visual checks. Use 8765 if port 8000 is occupied.
- After model changes, check the chase and cab views, wheel placement, livery switching, driving and a narrow touch layout in a WebGL browser when available.
- After airport changes, check airport inspection, gate selection, bridge sliders and reset, and return to driving.
- Check portrait and landscape layouts, simultaneous touch controls, pinch zoom and input release after rotation.
- Report checks that could not be completed. The simulator is an illustrative experience and is unsuitable for operational training.
