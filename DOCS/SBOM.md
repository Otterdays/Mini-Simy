# SBOM

## 2026-03-12 - M2 (No New Dependencies)
- M2 uses existing Three.js; no new packages added.

## 2026-03-12 - Test Suite
- `vitest` ^2.1.6 — unit test runner (dev only).

## 2026-03-12 - Phase 0 Dependencies

### Runtime
- `three` ^0.169.0 — 3D renderer and scene (Phase 0 render).

### Dev
- `electron` ^33.2.0 — desktop window shell.
- `vite` ^6.0.1 — bundler and dev server.
- `typescript` ^5.6.3 — type checking.
- `concurrently`, `wait-on`, `cross-env` — dev script helpers.

### Security Notes
- Electron: follow upstream security advisories; keep updated.
- No network or secrets in Phase 0 code.

## 2026-03-11 - Initial Entry

### Project
- Name: Mini Simy
- Stage: Pre-implementation
- Platform: Desktop

### Dependencies
- None installed yet.

### Security Notes
- Add every package install/remove immediately.
- Record source, version, and reason for inclusion.
- Mark high-risk packages for replacement review.
