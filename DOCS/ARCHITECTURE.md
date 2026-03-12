# ARCHITECTURE

## 2026-03-12 - Actor Bias Toward Preferred Plot
- `pickWanderTarget`: when preferred plot exists, bias (configurable) toward picking targets inside its bounds.
- Per-actor wander timeout (`actorWanderTimeouts` Map) replaces shared counter.
- `world/plots`: `getPlotById(id)` for preferred-plot bounds lookup.
- Config: `preferredPlotBias` (0–1) controls probability of biasing toward preferred plot.

## 2026-03-12 - M3 Additions
- `MarkPreferredPlot` command: marks selected plot as preferred (green highlight).
- `ResetSession` command: calls `resetSimulation()` for quick iteration.
- `Plot.preferred`, `SimSnapshot.preferredPlotId`.
- `world/plots`: `setPlotPreferred`, `getPreferredPlotId`.

## 2026-03-12 - M2 Additions
- `world/plots`: `createDefaultPlots`, `getPlotAt`, `setPlotSelected`.
- `simulation`: actors, wander, `initSimulation`, `SelectPlot` command.
- `SimSnapshot`: `actors`, `plots`, `selectedPlotId`.
- `render`: `Actor`, `Plot` highlight, `raycastToGround(screenX, screenY)`.
- `input`: `SelectPlot` enqueued from canvas click.

## 2026-03-11 - Initial Architecture Draft

## Goals
- Ship a fast prototype with stable module boundaries.
- Keep simulation and rendering decoupled for future scale.
- Support simple arcade behavior now and richer systems later.

## Proposed High-Level Modules
- `core`: app lifecycle, service registry, config, logging
- `simulation`: world clock, entities, AI state, events
- `world`: plots, terrain data, occupancy and navigation metadata
- `render`: camera, lighting, shadows, grass rendering, scene graph bridge
- `input`: time controls, camera movement, interaction mapping
- `ui`: HUD controls (pause/resume/speed, debug overlays)

## Data Flow
1. Input emits commands (`Pause`, `SetSpeed`, `SelectPlot`).
2. Simulation updates world state at fixed tick.
3. Render reads immutable snapshot from simulation state.
4. UI reads state and emits additional commands.

## Time Model
- Real-time with simulation speed multiplier.
- Initial multipliers: `0x`, `1x`, `2x`, `4x`.
- Pause is represented as `0x`.

## Expansion Notes
- Keep event bus simple now; do not add heavy ECS/event stack unless needed.
- Add subsystem contracts first, implementation depth second.
