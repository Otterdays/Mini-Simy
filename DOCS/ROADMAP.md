# ROADMAP

## 2026-03-12 - M3 First Playable Complete
- Mark preferred plot (M), session reset (Esc), HUD controls hint.
- First playable candidate delivered.
- Next: M4 Prototype Hardening or content expansion.

## 2026-03-12 - M2 Living Sim Slice Complete
- Actor wanders; plot selection via click; grass instancing; raycast for ground pick.
- Acceptance: actor runs 10+ min, plot selection obvious, grass + shadows stable.
- Next milestone: M3 First Playable Candidate.

## 2026-03-11 - Expanded Execution Plan (v2)

Reference blueprint: `DOCS/ENGINE_LAYOUT.md`

## Working Rhythm (Solo-Friendly)
- Time budget: 3 to 6 focused hours/week.
- Session split:
  - Session A (build): implement one vertical slice.
  - Session B (stabilize): fix, test, document, checkpoint.
- End every week with a runnable build, even if feature-thin.

## Milestone Ladder
- M0: Engine Shell
- M1: Time and Atmosphere
- M2: Living Sim Slice
- M3: First Playable Candidate
- M4: Prototype Hardening

## M0 - Engine Shell (Week 1-2)
### Objective
Get a reliable top-down 3D executable with clean module seams.

### Task Breakdown
1. Create startup/lifecycle flow (`init -> update -> render -> shutdown`).
2. Add top-down camera controller (pan, zoom, rotate optional).
3. Set fixed simulation tick and separate render frame updates.
4. Add debug overlay: fps, tick rate, sim speed, clock time.
5. Establish module contracts:
   - `simulation` owns truth
   - `render` reads snapshot
   - `input` emits commands

### Acceptance Checks
- Boot to visible world in under 3 seconds on dev machine.
- No crash during 5-minute idle run.
- Tick drift stays bounded (no runaway delta accumulation).

## M1 - Time and Atmosphere (Week 2-4)
### Objective
Make time progression and visual mood changes feel alive.

### Task Breakdown
1. Implement world clock (`minute`, `hour`, `day`).
2. Add speed states (`0x`, `1x`, `2x`, `4x`) and state indicator.
3. Drive directional light from clock curve.
4. Add shadow pass and tune cascade/distance for top-down usage.
5. Add ambient/fog changes for dawn/day/dusk/night readability.

### Acceptance Checks
- Full visual cycle can be previewed quickly via accelerated time.
- Pause freezes sim updates while UI remains responsive.
- Speed changes do not break animation or physics cadence.

## M2 - Living Sim Slice (Week 4-6)
### Objective
Prove "this world has life" with one household-level actor loop.

### Task Breakdown
1. Add actor entity with transform, move speed, and simple state.
2. Implement wander target selection and repath/retry behavior.
3. Add lightweight collision/occupancy check to avoid obvious clipping.
4. Add grass pass for environmental texture.
5. Introduce plot data model:
   - id, bounds, owner flag, selectable state
   - highlight feedback on hover/select

### Acceptance Checks
- Actor wanders continuously for 10 minutes without deadlock.
- Plot selection is deterministic and visually obvious.
- Grass + shadows maintain target performance floor.

## M3 - First Playable Candidate (Week 6-7)
### Objective
Ship a coherent tiny god-mode loop.

### Player Loop
1. Observe household movement and world mood.
2. Change time speed to influence pacing.
3. Pause to inspect plots and scene behavior.
4. Resume and continue observing emergent movement.

### Task Breakdown
1. Add minimal HUD (clock, speed, selected plot info).
2. Add save-less session reset button for quick iteration.
3. Add one "god touch" interaction (example: mark preferred plot).
4. Add error guards and user-facing fallback messages.

### Acceptance Checks
- New user can understand controls in under 60 seconds.
- 10+ minute session runs without critical exceptions.
- One short capture video demonstrates full loop end-to-end.

## M4 - Prototype Hardening (Week 7-9, Optional)
### Objective
Improve stability and readiness before adding deeper systems.

### Task Breakdown
1. Add smoke tests for startup and time-control transitions.
2. Add deterministic sim replay mode for debugging drift.
3. Add config file for tunables (tick, light curve, wander radius).
4. Profile cpu hotspots in update/render loop.
5. Clean architecture seams before new feature branches.

### Acceptance Checks
- Core loop survives repeated pause/speed stress tests.
- Major tunables are externalized, not hardcoded.
- No unresolved P1 bugs in `DOCS/debugs/`.

## Detailed Backlog (Prioritized)
### P0 - Must Have for First Playable
- Fixed-step simulation loop
- Time controls and HUD feedback
- Day/night lighting changes
- Basic shadows
- One wandering actor
- Plot selection and highlight

### P1 - Should Have Soon After
- Better wander steering (avoid jitter and corner pinning)
- Basic camera quality-of-life controls
- Simple scene audio cues for time transitions
- Session reset + quick preset toggles

### P2 - Later / Expansion
- Needs and mood
- Goal planner layer over wander
- Economy/resource loop
- Multi-household simulation
- Narrative event triggers

## Technical Decision Gates
- Gate A (after M1): Keep custom loop architecture or simplify update graph.
- Gate B (after M2): Pathing approach upgrade needed or not.
- Gate C (after M3): Move to content expansion or stabilize engine core first.

## Risks and Countermeasures (Expanded)
- Risk: architecture overdesign before gameplay feel is proven.
  - Countermeasure: do not start any subsystem without a playable test case.
- Risk: visual ambition hurts frame stability.
  - Countermeasure: maintain a quality ladder (low/med/high shadow settings).
- Risk: solo bandwidth limits throughput.
  - Countermeasure: max 2 in-progress tickets at once; finish before adding.

## Weekly Deliverable Template
- Build goal:
- Scope cut line (what can be dropped if time runs short):
- Demo artifact (gif/video/screenshot):
- Known issues:
- Next week first ticket:

## Immediate Next 2 Weeks (Concrete)
### Week 1
- Boot app, top-down camera, fixed tick, debug HUD.
- Deliverable: 30-second capture of running scene and HUD.

### Week 2
- Pause/resume/speed controls, basic light curve, early shadows.
- Deliverable: day/night timelapse capture with speed changes.

---

## 2026-03-11 - Initial Phased Plan

## North Star
Build a desktop top-down 3D god-game prototype where a single household wanders in a living world with controllable simulation time.

## Build Strategy
- Architecture first, minimal feature slices second.
- Always ship a playable state at each phase end.
- Keep every phase small enough for solo, few-hours/week execution.

## Phase 0 - Foundation (1-2 weeks)
### Outcomes
- Project boots and renders a basic top-down 3D scene.
- Core module boundaries exist (`core`, `simulation`, `world`, `render`, `input`, `ui`).

### Definition of Done
- App launches reliably from one command.
- Camera can move in top-down mode.
- Fixed simulation tick is running and visible in debug HUD.

## Phase 1 - Time and Atmosphere (1-2 weeks)
### Outcomes
- World clock drives day/night transitions.
- Scene lighting updates over time.
- Shadows render with acceptable performance baseline.

### Definition of Done
- Pause/resume works.
- Speed controls support `1x`, `2x`, `4x`.
- Light state visibly transitions through day and night.

## Phase 2 - Living World Slice (1-2 weeks)
### Outcomes
- At least one actor wanders continuously with basic steering/targeting.
- Grass rendering provides environmental texture.
- Plot system supports basic parcel ownership/selection.

### Definition of Done
- Actor loops through wander behavior without freezing.
- Player can select at least one plot and see visual feedback.
- Grass + shadows coexist at stable frame rate target.

## Phase 3 - First Playable Candidate (1 week)
### Outcomes
- Minimal god-game loop:
  - watch household wander
  - control simulation speed
  - observe day/night and shadows
  - inspect/select plots

### Definition of Done
- Session runs 10+ minutes without critical errors.
- Controls are understandable without external notes.
- Core systems are documented and trace-tagged.

## Stretch Backlog (Post-Prototype)
- Basic needs and mood system
- Goal-driven behavior layers above wandering
- Simple economy and resource sinks
- Multi-household/world expansion
- Event-driven storytelling hooks

## Risk Management
- Biggest risk: overbuilding architecture before feel is proven.
- Mitigation: every week must end with a playable scene update.
- Rule: if stuck after 3 fix attempts, log to `DOCS/debugs/` and narrow scope.

## First 5 Implementation Tickets
1. Bootstrap executable shell and top-down camera.
2. Add fixed-step world clock and debug time HUD.
3. Implement pause/resume/speed input mapping.
4. Add directional light cycle with shadow pass.
5. Implement single actor wandering over simple terrain.
