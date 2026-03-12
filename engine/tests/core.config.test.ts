// [TRACE: STYLE_GUIDE.md]
import { describe, it, expect } from "vitest";
import {
  getDefaultConfig,
  SIM_TICK_MS,
  MAX_TICK_ACCUMULATOR_MS,
  DEFAULT_SPEED,
} from "@/core/config";

describe("config", () => {
  it("getDefaultConfig returns expected shape", () => {
    const cfg = getDefaultConfig();
    expect(cfg).toHaveProperty("simTickMs");
    expect(cfg).toHaveProperty("maxAccumulatorMs");
    expect(cfg).toHaveProperty("defaultSpeed");
    expect(cfg).toHaveProperty("dragSensitivity");
    expect(cfg).toHaveProperty("panSpeed");
  });

  it("simTickMs matches SIM_TICK_MS constant", () => {
    const cfg = getDefaultConfig();
    expect(cfg.simTickMs).toBe(SIM_TICK_MS);
  });

  it("maxAccumulatorMs matches MAX_TICK_ACCUMULATOR_MS", () => {
    const cfg = getDefaultConfig();
    expect(cfg.maxAccumulatorMs).toBe(MAX_TICK_ACCUMULATOR_MS);
  });

  it("defaultSpeed matches DEFAULT_SPEED", () => {
    const cfg = getDefaultConfig();
    expect(cfg.defaultSpeed).toBe(DEFAULT_SPEED);
  });
});
