// [TRACE: ENGINE_LAYOUT.md]

import type { SimSnapshot } from "@/core/types";

let container: HTMLElement | null = null;
let fps = 0;
let lastFpsTime = 0;
let frameCount = 0;

export function initDebugHud(elementId: string): void {
  container = document.getElementById(elementId);
}

function updateFps(now: number): void {
  if (lastFpsTime === 0) lastFpsTime = now;
  frameCount++;
  const elapsed = now - lastFpsTime;
  if (elapsed >= 1000) {
    fps = Math.round((frameCount * 1000) / elapsed);
    frameCount = 0;
    lastFpsTime = now;
  }
}

export function updateHud(snapshot: SimSnapshot, now: number): void {
  updateFps(now);
  if (!container) return;
  const { clock, tickCount, tickRate, selectedPlotId, preferredPlotId, actors } = snapshot;
  const timeStr = `Day ${clock.day} ${String(clock.hour).padStart(2, "0")}:${String(
    Math.floor(clock.minute)
  ).padStart(2, "0")}`;
  const plotStr = selectedPlotId ? `Plot: ${selectedPlotId}` : "Plot: —";
  const prefStr = preferredPlotId ? `★ ${preferredPlotId}` : "";
  const actorStr = actors.length > 0 ? `Actor @ (${actors[0].x.toFixed(1)},${actors[0].z.toFixed(1)})` : "";
  const lines = [
    `FPS: ${fps} | Tick: ${tickCount} (${tickRate.toFixed(1)}/s) | Speed: ${clock.speed}x`,
    `${timeStr} | ${plotStr}${prefStr ? ` | Preferred: ${prefStr}` : ""}`,
    actorStr,
    "Drag/WASD: pan | Wheel: zoom | G: settings | Space: pause | 1/2/4: speed | Click: select | M: prefer | Esc: reset",
  ];
  container.textContent = lines.filter(Boolean).join("\n");
}

export function setHudVisible(visible: boolean): void {
  if (container) container.style.display = visible ? "block" : "none";
}
