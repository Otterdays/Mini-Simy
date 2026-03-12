// [TRACE: ARCHITECTURE.md, ROADMAP.md]
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  applyCommands,
  tick,
  snapshot,
  resetSimulation,
} from "@/simulation/simulationRoot";
import { setRuntimeConfig } from "@/core/config";

describe("simulationRoot", () => {
  beforeEach(() => resetSimulation());

  describe("applyCommands", () => {
    it("Pause sets speed to 0", () => {
      applyCommands([{ type: "Pause" }]);
      const snap = snapshot();
      expect(snap.clock.speed).toBe(0);
    });

    it("Resume restores speed when paused", () => {
      applyCommands([{ type: "Pause" }]);
      applyCommands([{ type: "Resume" }]);
      const snap = snapshot();
      expect(snap.clock.speed).toBe(1);
    });

    it("SetSpeed accepts 1, 2, 4", () => {
      applyCommands([{ type: "SetSpeed", payload: 4 }]);
      expect(snapshot().clock.speed).toBe(4);
      applyCommands([{ type: "SetSpeed", payload: 2 }]);
      expect(snapshot().clock.speed).toBe(2);
    });

    it("TogglePause toggles between 0 and 1", () => {
      applyCommands([{ type: "TogglePause" }]);
      expect(snapshot().clock.speed).toBe(0);
      applyCommands([{ type: "TogglePause" }]);
      expect(snapshot().clock.speed).toBe(1);
    });

    it("SelectPlot sets selected plot", () => {
      applyCommands([{ type: "SelectPlot", payload: "plot-0" }]);
      const snap = snapshot();
      expect(snap.selectedPlotId).toBe("plot-0");
      expect(snap.plots.find((p) => p.id === "plot-0")?.selected).toBe(true);
    });

    it("MarkPreferredPlot marks selected plot as preferred", () => {
      applyCommands([{ type: "SelectPlot", payload: "plot-1" }]);
      applyCommands([{ type: "MarkPreferredPlot" }]);
      const snap = snapshot();
      expect(snap.preferredPlotId).toBe("plot-1");
      expect(snap.plots.find((p) => p.id === "plot-1")?.preferred).toBe(true);
    });

    it("ResetSession resets simulation", () => {
      applyCommands([{ type: "SetSpeed", payload: 4 }]);
      for (let i = 0; i < 50; i++) tick();
      applyCommands([{ type: "ResetSession" }]);
      const snap = snapshot();
      expect(snap.clock.speed).toBe(1);
      expect(snap.clock.hour).toBe(8);
      expect(snap.tickCount).toBe(0);
    });
  });

  describe("tick", () => {
    it("does not advance clock when paused", () => {
      applyCommands([{ type: "Pause" }]);
      const before = snapshot();
      tick();
      tick();
      const after = snapshot();
      expect(after.clock.hour).toBe(before.clock.hour);
      expect(after.clock.minute).toBe(before.clock.minute);
      expect(after.tickCount).toBe(before.tickCount);
    });

    it("advances clock when running", () => {
      const before = snapshot();
      for (let i = 0; i < 120; i++) tick();
      const after = snapshot();
      expect(after.clock.minute).toBeGreaterThan(before.clock.minute);
      expect(after.tickCount).toBe(120);
    });

    it("dayProgress is 0-1 and reflects time", () => {
      applyCommands([{ type: "SetSpeed", payload: 4 }]);
      for (let i = 0; i < 2000; i++) tick();
      const snap = snapshot();
      expect(snap.clock.dayProgress).toBeGreaterThanOrEqual(0);
      expect(snap.clock.dayProgress).toBeLessThan(1);
    });

    it("actor biases toward preferred plot when preferredPlotBias is 1", () => {
      setRuntimeConfig({ preferredPlotBias: 1 });
      applyCommands([
        { type: "SelectPlot", payload: "plot-0" },
        { type: "MarkPreferredPlot" },
      ]);
      applyCommands([{ type: "SetSpeed", payload: 4 }]);
      for (let i = 0; i < 400; i++) tick();
      const snap = snapshot();
      const actor = snap.actors[0];
      const plot = snap.plots.find((p) => p.id === "plot-0")!;
      const { x, z, width, depth } = plot.bounds;
      expect(actor.x).toBeGreaterThanOrEqual(x);
      expect(actor.x).toBeLessThanOrEqual(x + width);
      expect(actor.z).toBeGreaterThanOrEqual(z);
      expect(actor.z).toBeLessThanOrEqual(z + depth);
    });
  });

  afterEach(() => {
    setRuntimeConfig({ preferredPlotBias: 0.65 });
  });

  describe("snapshot", () => {
    it("returns clock, tickCount, tickRate", () => {
      tick();
      const snap = snapshot();
      expect(snap).toHaveProperty("clock");
      expect(snap.clock).toMatchObject({
        day: expect.any(Number),
        hour: expect.any(Number),
        minute: expect.any(Number),
        speed: expect.any(Number),
        dayProgress: expect.any(Number),
      });
      expect(snap).toHaveProperty("tickCount");
      expect(snap).toHaveProperty("tickRate");
    });
  });
});
