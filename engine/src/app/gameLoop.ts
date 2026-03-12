// [TRACE: ENGINE_LAYOUT.md, ARCHITECTURE.md]

import { getDefaultConfig } from "@/core/config";
import { drain } from "@/input/commandQueue";
import {
  initSimulation,
  applyCommands,
  tick,
  snapshot,
} from "@/simulation/simulationRoot";
import { initRender, resize, render, type RenderContext } from "@/render/rendererRoot";
import { initDebugHud, updateHud } from "@/ui/debugHud";

let running = false;
let rafId = 0;
let accumulatorMs = 0;
let lastTime = 0;
let canvas: HTMLCanvasElement;

export function init(canvasEl: HTMLCanvasElement, hudElId: string): void {
  canvas = canvasEl;
  const config = getDefaultConfig();
  const rect = canvas.getBoundingClientRect();
  const ctx: RenderContext = {
    width: rect.width,
    height: rect.height,
    canvas: canvasEl,
  };
  initRender(ctx);
  initSimulation();
  initDebugHud(hudElId);
  accumulatorMs = 0;
  lastTime = performance.now();
}

export function start(): void {
  if (running) return;
  running = true;
  lastTime = performance.now();
  accumulatorMs = 0;
  loop(performance.now());
}

function loop(now: number): void {
  if (!running) return;
  rafId = requestAnimationFrame(loop);
  const config = getDefaultConfig();
  const deltaMs = Math.min(now - lastTime, 100);
  lastTime = now;
  if (deltaMs <= 0) return;

  applyCommands(drain());
  accumulatorMs += deltaMs;
  if (accumulatorMs > config.maxAccumulatorMs) accumulatorMs = config.maxAccumulatorMs;
  while (accumulatorMs >= config.simTickMs) {
    tick();
    accumulatorMs -= config.simTickMs;
  }

  const snap = snapshot();
  resize(canvas.clientWidth, canvas.clientHeight);
  render(snap);
  updateHud(snap, now);
}

export function stop(): void {
  running = false;
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
}

export function isRunning(): boolean {
  return running;
}
