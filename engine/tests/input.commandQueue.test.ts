// [TRACE: ENGINE_LAYOUT.md]
import { describe, it, expect } from "vitest";
import { enqueue, drain } from "@/input/commandQueue";

describe("commandQueue", () => {
  it("drain returns empty array when queue is empty", () => {
    let out = drain();
    expect(out).toEqual([]);
  });

  it("enqueue then drain returns commands in order", () => {
    enqueue({ type: "Pause" });
    enqueue({ type: "SetSpeed", payload: 2 });
    const out = drain();
    expect(out).toHaveLength(2);
    expect(out[0]).toEqual({ type: "Pause" });
    expect(out[1]).toEqual({ type: "SetSpeed", payload: 2 });
  });

  it("drain clears the queue", () => {
    enqueue({ type: "Resume" });
    drain();
    expect(drain()).toEqual([]);
  });
});
