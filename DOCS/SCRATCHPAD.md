# SCRATCHPAD

## 2026-03-12 - Actor Bias Toward Preferred Plot
- [x] Actor wanders toward preferred plot when one is marked (configurable bias).
- [x] Config: `preferredPlotBias` (default 0.65); tunable in `public/config.json`.
- [x] Fixed per-actor wander timeout (was shared across all actors).
- [x] New: `world/plots.getPlotById`, `simulation.pickWanderTarget` bias logic.
- Tests: 21 (added actor biases toward preferred plot when preferredPlotBias=1).

## 2026-03-12 - Settings + Grid Done
- [x] Ground grid toggle (settings).
- [x] Hover cell outline (green wireframe).
- [x] Settings menu (G key, Ground grid checkbox).

## 2026-03-12 - M4 Prototype Hardening Done
- [x] Mouse drag to pan (threshold 4px to distinguish from click).
- [x] Config file `public/config.json`; loadRuntimeConfig at startup.
- [x] Smoke tests for pause/speed stress.

## 2026-03-12 - M3 First Playable Done
- [x] T-013 Minimal God HUD (multi-line, controls hint).
- [x] T-014 Mark preferred plot (M key, green highlight).
- [x] T-015 Session reset (Escape).
- Next: M4 Prototype Hardening or content expansion.

## 2026-03-12 - M2 Living Sim Slice Done
- [x] T-009 Grass (InstancedMesh 800 blades).
- [x] T-010 Actor entity (cylinder, sim-owned).
- [x] T-011 Wander (pick target, move, timeout retry).
- [x] T-012 Plot system (9 plots, click select, highlight).
- Next: T-013 Minimal God HUD, T-014 One God Interaction, T-015 First Playable Stabilization.

## 2026-03-12 - Last 5 Actions (M2)
1. Added world/plots, Actor/Plot types, SelectPlot command.
2. Implemented wander behavior and initSimulation.
3. Added grass, actor mesh, plot highlights, raycastToGround.
4. Wired click → raycast → getPlotAt → enqueue SelectPlot.
5. Updated all DOCS per docs-update-style (add at top, never delete).

## 2026-03-12 - Test Suite Added
- Vitest config and 15 unit tests for config, commandQueue, simulation.
- `npm test` and `npm run test:watch` scripts.
- `resetSimulation()` exported for test isolation.

## 2026-03-12 - M1 Time and Atmosphere Done
- [x] T-005 World clock (dayProgress 0–1 for lighting).
- [x] T-006 Time controls (Space toggle, R resume, 1/2/4 speed).
- [x] T-007 Directional light cycle (sun position, intensity, color from dayProgress).
- [x] T-008 Shadows baseline (PCF soft shadows, ground plane).
- Next: T-009 Starter terrain/grass, T-010 Actor entity, T-011 Wander behavior, T-012 Plot system.

## 2026-03-11 - Engine Layout Checkpoint
- [ ] Choose stack path: Path A (faster prototype) or Path B (max control)
- [ ] Create `engine/src` folder skeleton from `DOCS/ENGINE_LAYOUT.md`
- [ ] Start `T-001` using startup/shutdown order from layout doc
- [ ] Start `T-004` debug HUD with fps/tick/speed placeholders

## 2026-03-11 - Blockers
- Stack decision pending; bootstrap implementation should wait for choice.

## 2026-03-11 - Last 5 Actions
1. Created `DOCS/ENGINE_LAYOUT.md` with Phase 0 structure and contracts.
2. Defined startup/shutdown sequence and loop handoff boundaries.
3. Added language-agnostic interfaces for command/sim/render modules.
4. Added two stack paths aligned to prototype speed vs control tradeoff.
5. Linked engine layout from project summary quick links.

## 2026-03-11 - Planning Checkpoint
- [ ] Start `T-001` bootstrap app loop
- [ ] Start `T-003` fixed simulation tick
- [ ] Start `T-002` top-down camera
- [ ] Confirm what rendering/input stack the custom engine uses first

## 2026-03-11 - Blockers
- Engine implementation stack still unspecified; affects bootstrap details.

## 2026-03-11 - Last 5 Actions
1. Expanded roadmap into milestone-level execution plan.
2. Added `DOCS/TICKETS.md` with 15 session-sized tickets.
3. Synced summary links for planning docs.
4. Narrowed immediate next work to Phase 0 bootstrap tickets.
5. Captured current planning blocker around engine stack choice.

## 2026-03-11 - Active Tasks
- [ ] Define engine module boundaries for simulation, render, world, input, and tooling
- [ ] Build minimal executable shell that opens a 3D top-down scene
- [ ] Implement world clock and day/night state transitions
- [ ] Add time controls (pause, resume, 1x/2x/4x)
- [ ] Create wandering actor prototype
- [ ] Implement plot system v1 (grid or parcel model)
- [ ] Add grass rendering pass and basic lighting setup

## 2026-03-11 - Blockers
- No blocker yet; architecture decisions still open.

## 2026-03-11 - Last 5 Actions
1. Collected initial vision and scope constraints from project owner.
2. Initialized top-level project documentation.
3. Established MVP feature targets aligned to available weekly time.
4. Created phased roadmap for first playable.
5. Captured architecture-first approach with fail-fast checkpoints.

## Next Checkpoint Prompt
- Revisit this file after first engine shell + clock module are running.
