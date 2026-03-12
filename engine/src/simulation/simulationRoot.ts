// [TRACE: ENGINE_LAYOUT.md, ARCHITECTURE.md]

import type { ICommand } from "@/core/types";
import type { SimSnapshot, ClockState, SimSpeed, Actor } from "@/core/types";
import { getDefaultConfig } from "@/core/config";
import {
  createDefaultPlots,
  getPlots,
  getPlotById,
  setPlotSelected,
  setPlotPreferred,
  getPreferredPlotId,
} from "@/world/plots";

function getConfig() {
  return getDefaultConfig();
}

let clock: ClockState = {
  day: 0,
  hour: 8,
  minute: 0,
  speed: 1,
  dayProgress: 8 / 24,
};
let tickCount = 0;
let lastTickRate = 0;
let tickRateAccumulator = 0;
let tickRateFrames = 0;
let actors: Actor[] = [];
let selectedPlotId: string | null = null;
const actorWanderTimeouts = new Map<string, number>();

function applyCommand(cmd: ICommand): void {
  if (cmd.type === "Pause") {
    clock.speed = 0;
    return;
  }
  if (cmd.type === "Resume") {
    clock.speed = clock.speed === 0 ? 1 : clock.speed;
    return;
  }
  if (cmd.type === "TogglePause") {
    clock.speed = clock.speed === 0 ? 1 : 0;
    return;
  }
  if (cmd.type === "SetSpeed" && typeof cmd.payload === "number") {
    const v = cmd.payload as SimSpeed;
    if (v === 0 || v === 1 || v === 2 || v === 4) clock.speed = v;
  }
  if (cmd.type === "SelectPlot") {
    const id = cmd.payload === "" || cmd.payload == null ? null : String(cmd.payload);
    setPlotSelected(id ?? "", false);
    if (id) setPlotSelected(id, true);
    selectedPlotId = id;
  }
  if (cmd.type === "MarkPreferredPlot") {
    setPlotPreferred(selectedPlotId);
  }
  if (cmd.type === "ResetSession") {
    resetSimulation();
  }
}

function advanceClock(deltaMs: number): void {
  if (clock.speed === 0) return;
  const minutesToAdd = (deltaMs * clock.speed) / 60_000;
  clock.minute += minutesToAdd;
  while (clock.minute >= 60) {
    clock.minute -= 60;
    clock.hour += 1;
  }
  while (clock.hour >= 24) {
    clock.hour -= 24;
    clock.day += 1;
  }
}

export function applyCommands(commands: ICommand[]): void {
  commands.forEach(applyCommand);
}

function pickWanderTarget(actor: Actor): void {
  const cfg = getConfig();
  const preferredId = getPreferredPlotId();
  const preferredPlot = preferredId ? getPlotById(preferredId) : null;
  const usePreferred =
    preferredPlot &&
    cfg.preferredPlotBias > 0 &&
    Math.random() < cfg.preferredPlotBias;

  if (usePreferred && preferredPlot) {
    const { x, z, width, depth } = preferredPlot.bounds;
    const margin = 0.5;
    actor.targetX = x + margin + Math.random() * Math.max(0, width - 2 * margin);
    actor.targetZ = z + margin + Math.random() * Math.max(0, depth - 2 * margin);
  } else {
    const r = cfg.wanderRadius;
    actor.targetX = actor.x + (Math.random() * 2 - 1) * r;
    actor.targetZ = actor.z + (Math.random() * 2 - 1) * r;
  }
  actor.state = "wander";
  actorWanderTimeouts.set(actor.id, 0);
}

function updateActors(): void {
  if (clock.speed === 0) return;
  const cfg = getConfig();
  for (const actor of actors) {
    const dx = actor.targetX - actor.x;
    const dz = actor.targetZ - actor.z;
    const dist = Math.sqrt(dx * dx + dz * dz);
    const timeout = actorWanderTimeouts.get(actor.id) ?? 0;

    if (dist < 0.05) {
      pickWanderTarget(actor);
      continue;
    }
    if (timeout >= cfg.wanderTimeoutTicks) {
      pickWanderTarget(actor);
      continue;
    }
    actorWanderTimeouts.set(actor.id, timeout + 1);
    const step = Math.min(actor.speed, dist);
    actor.x += (dx / dist) * step;
    actor.z += (dz / dist) * step;
  }
}

export function tick(): void {
  const cfg = getConfig();
  if (clock.speed > 0) {
    advanceClock(cfg.simTickMs);
    updateActors();
    tickCount++;
  }
  tickRateAccumulator += cfg.simTickMs;
  tickRateFrames++;
  if (tickRateAccumulator >= 1000) {
    lastTickRate = (tickRateFrames * 1000) / tickRateAccumulator;
    tickRateAccumulator = 0;
    tickRateFrames = 0;
  }
}

function computeDayProgress(): number {
  const totalMinutes = clock.hour * 60 + clock.minute;
  return (totalMinutes % (24 * 60)) / (24 * 60);
}

export function snapshot(): SimSnapshot {
  clock.dayProgress = computeDayProgress();
  const plots = getPlots().map((p) => ({ ...p }));
  return {
    clock: { ...clock },
    tickCount,
    tickRate: lastTickRate,
    actors: actors.map((a) => ({ ...a })),
    plots,
    selectedPlotId,
    preferredPlotId: getPreferredPlotId(),
  };
}

export function initSimulation(): void {
  createDefaultPlots();
  const cfg = getConfig();
  actors = [
    {
      id: "actor-0",
      x: 0,
      z: 0,
      targetX: 5,
      targetZ: 5,
      state: "wander",
      speed: cfg.actorSpeed,
    },
  ];
  actorWanderTimeouts.clear();
  selectedPlotId = null;
}

/** Reset simulation state for tests or session reset. */
export function resetSimulation(): void {
  initSimulation();
  clock = {
    day: 0,
    hour: 8,
    minute: 0,
    speed: 1,
    dayProgress: 8 / 24,
  };
  tickCount = 0;
  lastTickRate = 0;
  tickRateAccumulator = 0;
  tickRateFrames = 0;
}
