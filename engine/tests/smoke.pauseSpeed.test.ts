// [TRACE: ROADMAP.md M4]
import { describe, it, expect } from "vitest";
import {
  applyCommands,
  tick,
  snapshot,
  resetSimulation,
} from "@/simulation/simulationRoot";

describe("smoke: pause and speed transitions", () => {
  beforeEach(() => resetSimulation());

  it("survives repeated pause/resume cycles", () => {
    for (let i = 0; i < 20; i++) {
      applyCommands([{ type: "TogglePause" }]);
      tick();
      tick();
      applyCommands([{ type: "TogglePause" }]);
      tick();
    }
    const snap = snapshot();
    expect(snap.clock.speed).toBe(1);
  });

  it("survives speed changes 1x->2x->4x->0x->1x", () => {
    applyCommands([{ type: "SetSpeed", payload: 2 }]);
    for (let i = 0; i < 10; i++) tick();
    applyCommands([{ type: "SetSpeed", payload: 4 }]);
    for (let i = 0; i < 10; i++) tick();
    applyCommands([{ type: "Pause" }]);
    for (let i = 0; i < 5; i++) tick();
    applyCommands([{ type: "Resume" }]);
    for (let i = 0; i < 5; i++) tick();
    const snap = snapshot();
    expect(snap.tickCount).toBeGreaterThan(0);
  });
});
