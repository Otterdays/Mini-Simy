# SUMMARY

## 2026-03-12 - Actor Bias Toward Preferred Plot
- Actor wanders toward preferred plot when one is marked; bias tunable via `preferredPlotBias` (default 0.65).
- Fixed per-actor wander timeout (was shared across all actors).
- New: `world/plots.getPlotById`, config `preferredPlotBias`.
- Tests: 21.

## 2026-03-12 - Settings Menu + Ground Grid
- Ground grid overlay (toggle in settings); 10-unit cells, 8×8.
- Hover cell outline: green wireframe on ground under cursor.
- Settings menu (G key): panel with Ground grid toggle.
- New: `core/settings.ts`, `input/mouseState.ts`, `ui/settingsMenu.ts`.

## 2026-03-12 - M4 Prototype Hardening
- Mouse drag to pan (left-click drag; click without drag still selects plot).
- Config file: `public/config.json` for tunables (dragSensitivity, panSpeed, etc.).
- Smoke tests for pause/speed transitions.
- Tests: 20.

## 2026-03-12 - M3 First Playable Candidate Complete
- T-013: Minimal God HUD (clock, speed, plot, preferred, actor, controls hint).
- T-014: Mark preferred plot (M key); green highlight for preferred plots.
- T-015: Session reset (Escape key); ResetSession command.
- Tests: 18 (added MarkPreferredPlot, ResetSession).

## 2026-03-12 - M2 Living Sim Slice Complete
- T-009: Starter terrain and grass (800 instanced grass blades, green ground).
- T-010: Actor entity (cylinder mesh, position from snapshot).
- T-011: Wander behavior (random target, move toward, timeout retry).
- T-012: Plot system (9 plots, click to select, yellow highlight overlay).
- New: `world/plots.ts`, Actor/Plot types, SelectPlot command, raycastToGround.
- HUD: selected plot id, actor position. Click plot to select; click empty to deselect.
- Tests: 16 (added SelectPlot test).

## 2026-03-12 - Test Suite
- Vitest unit tests: 15 tests for core/config, input/commandQueue, simulation/simulationRoot.
- Run `npm test` or `npm run test:watch`.

## 2026-03-12 - M1 Time and Atmosphere Complete
- Day/night light cycle driven by clock; dawn/day/dusk/night visually distinct.
- Shadows on ground and test cube; PCF soft shadows.
- Space toggles pause; R resume; 1/2/4 speed.
- Ground plane added for shadow receive.

## 2026-03-12 - Phase 0 Complete
- Engine shell: Electron + Vite + TypeScript; init → update → render → shutdown.
- Fixed simulation tick with accumulator and drift cap; snapshot for render.
- Top-down camera with pan (WASD/arrows) and zoom (wheel).
- Debug HUD: FPS, tick count, tick rate, speed, day/time.
- Run: `npm run dev` or `launch.bat`; in browser: `npx vite` then open http://localhost:5173.

## 2026-03-11 - Engine Layout Added

### Architecture Readiness
- Added concrete Phase 0 engine folder/module blueprint.
- Added startup/shutdown order and loop contracts.
- Added two stack paths with a prototype-first recommendation.

## 2026-03-11 - Planning Update

### Planning State
- Roadmap expanded into milestone-level execution detail.
- Ticket board added for session-sized implementation work.
- Current project mode: documentation-complete enough to begin Phase 0.

## 2026-03-11 - Initial Project Setup

### Project Direction
- Platform: Desktop
- Engine: Custom top-down 3D engine
- Core loop: entities wander in a living world
- Initial scope: single household simulation
- Complexity target: simple arcade now, scalable later
- Dev style: solo, few hours/week, AI-assisted prototyping

### MVP Goals
- World clock + day/night cycle
- Lighting with light/dark transitions and shadows
- Grass rendering and basic world terrain feel
- Plot system (placeable/ownable game-space units)
- Time controls: pause/resume/speed
- Wandering simulation for household actors

### Quick Links
- Engine layout: `DOCS/ENGINE_LAYOUT.md`
- Ticket board: `DOCS/TICKETS.md`
- Active tasks: `DOCS/SCRATCHPAD.md`
- Architecture: `DOCS/ARCHITECTURE.md`
- Changelog: `DOCS/CHANGELOG.md`
- Security inventory: `DOCS/SBOM.md`
- Style and conventions: `DOCS/STYLE_GUIDE.md`
- Product reasoning: `DOCS/My_Thoughts.md`
- Roadmap details: `DOCS/ROADMAP.md`
