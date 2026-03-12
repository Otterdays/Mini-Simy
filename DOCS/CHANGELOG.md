# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- Actor bias toward preferred plot: when marked, actor wanders toward it (configurable `preferredPlotBias`, default 0.65)
- Per-actor wander timeout (fixes shared-counter bug)
- `world/plots.getPlotById`, config `preferredPlotBias` in config.json
- Settings menu (G): ground grid toggle; hover cell outline on ground
- M4 Prototype Hardening: mouse drag pan, config.json tunables, smoke tests
- M3 First Playable: MarkPreferredPlot, ResetSession, HUD controls hint, preferred plot highlight
- M2 Living Sim Slice: grass (InstancedMesh), actor wander, plot system, SelectPlot, raycast
- Test suite: Vitest, 16 unit tests including SelectPlot; `resetSimulation()` for isolation
- M1 Time and Atmosphere: day/night light cycle, shadows, dayProgress, TogglePause (T-005–T-008)
- Phase 0 implementation: app loop, fixed tick, top-down camera, debug HUD (T-001–T-004)
- `engine/src`: app, core, input, simulation, render, ui, world, tooling stubs
- Electron main process and Vite-based renderer; launch.bat for one-click dev
- `DOCS/ENGINE_LAYOUT.md` with Phase 0 engine folder blueprint
- Stack-path decision guidance for prototype speed vs engine control
- Initial project documentation set in `DOCS/`
- Project `README.md` bootstrap
- MVP direction and phased roadmap
