# TICKETS

## 2026-03-11 - Initial Execution Board

## How To Use This File
- Keep at most 2 tickets in progress at once.
- Finish or cut scope before opening new work.
- If blocked after 3 attempts, log it in `DOCS/debugs/`.
- Move from top to bottom; only skip when a dependency is missing.

## Status Legend
- `todo`
- `doing`
- `done`
- `cut`
- `blocked`

## M0 - Engine Shell

### T-001 - Bootstrap App Loop
- Status: `done`
- Goal: Create the executable shell and lifecycle flow.
- Includes:
  - `init -> update -> render -> shutdown`
  - basic window creation
  - clean app exit path
- Depends on: none
- Done when:
  - app opens reliably
  - close action exits cleanly
  - no startup crash on empty scene

### T-002 - Add Top-Down Camera
- Status: `done`
- Goal: Make the scene readable from a god-game viewpoint.
- Includes:
  - top-down angle
  - pan
  - zoom
  - optional rotate if low effort
- Depends on: `T-001`
- Done when:
  - camera movement feels stable
  - player can inspect the whole starter area

### T-003 - Fixed Simulation Tick
- Status: `done`
- Goal: Separate simulation timing from render timing.
- Includes:
  - fixed-step update loop
  - delta accumulator
  - drift protection
- Depends on: `T-001`
- Done when:
  - sim tick remains stable during fps changes
  - pause hooks can attach later without redesign

### T-004 - Debug HUD
- Status: `done`
- Goal: Expose enough live state to debug the prototype fast.
- Includes:
  - fps
  - sim tick rate
  - sim speed
  - world clock placeholder
- Depends on: `T-001`, `T-003`
- Done when:
  - all fields update live
  - HUD can be hidden if needed

## M1 - Time and Atmosphere

### T-005 - World Clock
- Status: `done`
- Goal: Add clock state that drives the rest of the sim.
- Includes:
  - minute/hour/day tracking
  - normalized day progress
  - clock readout for HUD
- Depends on: `T-003`, `T-004`
- Done when:
  - clock advances consistently
  - clock can run faster than real-time

### T-006 - Time Controls
- Status: `done`
- Goal: Control simulation pace without touching engine internals.
- Includes:
  - pause
  - resume
  - `1x`, `2x`, `4x`
  - visible current speed state
- Depends on: `T-005`
- Done when:
  - time state changes instantly
  - pausing freezes sim but not UI

### T-007 - Directional Light Cycle
- Status: `done`
- Goal: Make time of day visible in the world.
- Includes:
  - sun rotation or equivalent light direction curve
  - intensity/color changes
  - readable dawn/day/dusk/night states
- Depends on: `T-005`
- Done when:
  - accelerated cycle clearly shows mood changes
  - noon and night are visually distinct

### T-008 - Shadows Baseline
- Status: `done`
- Goal: Add shadows early so visual cost is known now, not later.
- Includes:
  - basic shadow setup
  - quality toggle or config values
  - top-down tuning pass
- Depends on: `T-007`
- Done when:
  - shadows remain readable from camera height
  - performance hit is measurable and acceptable

## M2 - Living Sim Slice

### T-009 - Starter Terrain and Grass
- Status: `done`
- Goal: Replace empty test space with a simple readable world.
- Includes:
  - flat starter terrain
  - grass rendering pass or grass instances
  - basic material separation
- Depends on: `T-002`
- Done when:
  - scene reads as outdoors
  - grass does not destroy frame rate

### T-010 - Actor Entity Base
- Status: `done`
- Goal: Create one sim actor with only the data needed for wandering.
- Includes:
  - transform
  - movement speed
  - current target
  - simple sim state
- Depends on: `T-003`, `T-009`
- Done when:
  - actor exists in world and updates each tick

### T-011 - Wander Behavior v1
- Status: `done`
- Goal: Make the household feel alive with simple autonomous motion.
- Includes:
  - random target selection
  - move toward target
  - timeout/retry if stuck
- Depends on: `T-010`
- Done when:
  - actor wanders for 10 minutes without soft-locking
  - motion is readable, not teleporting or jittering badly

### T-012 - Plot System v1
- Status: `done`
- Goal: Give the player something structured to inspect and influence.
- Includes:
  - plot data model
  - selectable bounds
  - visual highlight
  - selected plot readout
- Depends on: `T-002`, `T-009`
- Done when:
  - at least one plot can be selected reliably
  - selection feedback is obvious

## M3 - First Playable Candidate

### T-013 - Minimal God HUD
- Status: `done`
- Goal: Surface the tiny god-game loop in one place.
- Includes:
  - clock
  - speed controls
  - selected plot info
  - actor status snippet
- Depends on: `T-006`, `T-011`, `T-012`
- Done when:
  - player can understand current sim state at a glance

### T-014 - One God Interaction
- Status: `done`
- Goal: Add one light-touch act of influence to prove the fantasy.
- Includes:
  - choose one:
    - mark preferred plot
    - ping location for actor bias
    - freeze/unfreeze selected plot
- Depends on: `T-011`, `T-012`, `T-013`
- Done when:
  - player action causes visible sim response
  - feature is understandable without explanation

### T-015 - First Playable Stabilization
- Status: `done`
- Goal: Turn the prototype into a repeatable demo build.
- Includes:
  - session reset
  - basic error guards
  - 10-minute soak run
  - updated docs and debug notes
- Depends on: `T-008`, `T-013`, `T-014`
- Done when:
  - prototype survives a 10-minute session
  - controls are understandable
  - major issues are documented

## Suggested First 3 Tickets
1. `T-001 - Bootstrap App Loop`
2. `T-003 - Fixed Simulation Tick`
3. `T-002 - Add Top-Down Camera`

## Cut Rules
- Cut rotate before cut pan/zoom.
- Cut fancy fog before cut readable day/night.
- Cut complex pathfinding before cut simple wandering.
- Cut content breadth before cut frame stability.
