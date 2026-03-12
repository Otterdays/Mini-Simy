# ENGINE_LAYOUT

## 2026-03-12 - M2 File Additions
- `engine/src/world/plots.ts`: `createDefaultPlots`, `getPlotAt`, `setPlotSelected`.
- `engine/src/core/types.ts`: `Actor`, `Plot`, `PlotBounds`, `ActorState`; `SimSnapshot` extended.
- `engine/src/render/rendererRoot.ts`: grass mesh, actor mesh, plot highlights, `raycastToGround`.
- `engine/src/simulation/simulationRoot.ts`: `initSimulation`, wander logic, `SelectPlot`.

## 2026-03-11 - Phase 0 Module Blueprint

## Purpose
Define a concrete project structure for the custom top-down 3D engine so
`T-001` through `T-004` can start immediately without re-architecting later.

## Design Rules
- Keep simulation as source of truth.
- Keep render read-only against simulation snapshot.
- Keep input command-based, not direct state mutation.
- Keep modules small and replaceable.

## Suggested Root Layout
```txt
Mini-Simy/
  DOCS/
  engine/
    src/
      app/
      core/
      input/
      simulation/
      world/
      render/
      ui/
      tooling/
    tests/
    assets/
      materials/
      meshes/
      shaders/
      textures/
    config/
  scripts/
  README.md
```

## Folder Responsibilities

### `engine/src/app`
- Entry point and app lifecycle.
- Owns startup/shutdown order.
- Hosts the main game loop orchestrator.

### `engine/src/core`
- Shared contracts and utility primitives only.
- Time helpers, ids, result/error types, config loader.
- No rendering or gameplay-specific logic.

### `engine/src/input`
- Device input adapters.
- Maps raw input to commands (`Pause`, `SetSpeed`, `MoveCamera`).
- Publishes commands into a queue consumed by simulation.

### `engine/src/simulation`
- Fixed-step update.
- World clock, actors, gameplay state machines.
- Applies input commands to mutate authoritative state.

### `engine/src/world`
- Plot data, terrain metadata, occupancy maps.
- Static and semi-static spatial data for simulation and render.
- No direct device/input concerns.

### `engine/src/render`
- Camera system, lighting, shadows, grass, draw submission.
- Reads immutable simulation snapshot.
- Contains visual quality knobs for fast performance tuning.

### `engine/src/ui`
- HUD and debug overlays.
- Reads state and emits commands only.
- No direct writes to simulation state.

### `engine/src/tooling`
- Dev-only helpers (debug panels, perf probes, trace hooks).
- Can be disabled in release builds.

## Startup and Shutdown Order

### Startup
1. Load config and quality profile.
2. Initialize window/device and render backend.
3. Initialize world seed and simulation state.
4. Initialize input mappings and command queue.
5. Initialize UI and debug overlay.
6. Enter main loop.

### Shutdown
1. Stop loop and flush pending commands.
2. Release UI and tooling resources.
3. Release simulation/world resources.
4. Release renderer and window handles.
5. Persist optional session diagnostics.

## Main Loop Contract

### Update Loop
- Collect input.
- Convert input to commands.
- Step simulation at fixed tick.
- Produce immutable snapshot.

### Render Loop
- Consume latest snapshot.
- Draw world + actors + lighting + shadows.
- Draw HUD and debug overlays.

## Core Interfaces (Language-Agnostic)
```txt
ICommand
  - type
  - payload

ICommandQueue
  - enqueue(command)
  - drain() -> command[]

ISimulation
  - applyCommands(command[])
  - tick(fixedDeltaMs)
  - snapshot() -> SimSnapshot

IRenderer
  - render(snapshot, renderContext)

IClock
  - setSpeed(multiplier)
  - pause()
  - resume()
```

## Minimal Data Shapes
```txt
SimState
  - clock: { day, hour, minute, speed }
  - actors: Actor[]
  - plots: Plot[]

Actor
  - id
  - position
  - velocity
  - state (idle/wander)
  - targetPosition

Plot
  - id
  - bounds
  - selected
  - ownerTag
```

## Phase 0 File Targets
- `engine/src/app/main.*`
- `engine/src/app/gameLoop.*`
- `engine/src/core/config.*`
- `engine/src/input/commandQueue.*`
- `engine/src/simulation/simulationRoot.*`
- `engine/src/render/rendererRoot.*`
- `engine/src/ui/debugHud.*`

## Two Practical Stack Paths (Pick One)

### Path A - Faster Prototype
- Language/tooling: TypeScript + native desktop shell strategy.
- Why: faster iteration and easier AI-assisted scaffolding.
- Tradeoff: lower raw rendering control vs native-heavy stack.

### Path B - Max Engine Control
- Language/tooling: C++ core with lightweight scripting for tools.
- Why: tight control over render/update performance.
- Tradeoff: slower prototyping velocity at solo part-time pace.

## Recommendation for Current Constraints
- Start with Path A for first playable speed.
- Keep contracts strict so systems can migrate later if needed.
- Re-evaluate after `M3` using performance + iteration metrics.
