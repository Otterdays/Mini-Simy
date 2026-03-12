# STYLE_GUIDE

## 2026-03-12 - M2 Conventions
- Actor/Plot types in `core/types.ts`; extend `SimSnapshot` when adding sim state.
- Plot selection: command-based (`SelectPlot`); render reads `snapshot.plots` for highlight.
- New world data: add to `world/`; simulation calls `initSimulation` on reset.

## 2026-03-12 - Testing
- Unit tests: Vitest in `engine/tests/**/*.test.ts`.
- Run: `npm test` (single run), `npm run test:watch` (watch).
- Target: 80% coverage on business logic (per user rules).
- Prefer unit tests for simulation, config, input; E2E later if needed.
- Use `resetSimulation()` for test isolation in simulation tests.

## 2026-03-11 - Baseline Conventions

### Core Principles
- KISS: simple systems first, complexity by evidence.
- YAGNI: postpone systems until triggered by roadmap need.
- DRY: extract only after third real repetition.
- Fail Fast: assert invalid states early.

### Naming
- camelCase for JS/TS style identifiers
- snake_case for Python style identifiers
- kebab-case for CSS and file names where applicable

### Code Limits
- 100 chars per line target
- 50 lines per function target
- 400 lines per file target

### Comments
- Explain WHY, not WHAT.
- Prefixes: `TODO:`, `FIXME:`, `NOTE:`

### Trace Tags
- Use `// [TRACE: filename.md]` to link implementation to docs.
- First targets: `ARCHITECTURE.md`, `SCRATCHPAD.md`, `ROADMAP.md`

### Runtime Rules
- Remove debug logs before committing stable milestones.
- Never hardcode secrets; use environment files for local-only values.
