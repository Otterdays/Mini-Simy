// [TRACE: ENGINE_LAYOUT.md]

export const SIM_TICK_MS = 50;
export const MAX_TICK_ACCUMULATOR_MS = 200;
export const DEFAULT_SPEED = 1;
export const ACTOR_SPEED = 0.08;
export const WANDER_RADIUS = 20;
export const WANDER_TIMEOUT_TICKS = 120;
export const DRAG_SENSITIVITY = 0.15;
export const DRAG_THRESHOLD = 4;
export const PAN_SPEED = 0.4;
export const ZOOM_SENSITIVITY = 0.05;
export const PREFERRED_PLOT_BIAS = 0.65;

export interface AppConfig {
  simTickMs: number;
  maxAccumulatorMs: number;
  defaultSpeed: number;
  actorSpeed: number;
  wanderRadius: number;
  wanderTimeoutTicks: number;
  dragSensitivity: number;
  dragThreshold: number;
  panSpeed: number;
  zoomSensitivity: number;
  preferredPlotBias: number;
}

let runtimeOverrides: Partial<AppConfig> = {};

export function setRuntimeConfig(overrides: Partial<AppConfig>): void {
  runtimeOverrides = { ...runtimeOverrides, ...overrides };
}

export async function loadRuntimeConfig(): Promise<void> {
  try {
    const res = await fetch("/config.json");
    if (res.ok) {
      const data = await res.json();
      setRuntimeConfig(data);
    }
  } catch {
    // Use defaults if config missing or invalid
  }
}

export function getDefaultConfig(): AppConfig {
  return {
    simTickMs: SIM_TICK_MS,
    maxAccumulatorMs: MAX_TICK_ACCUMULATOR_MS,
    defaultSpeed: DEFAULT_SPEED,
    actorSpeed: ACTOR_SPEED,
    wanderRadius: WANDER_RADIUS,
    wanderTimeoutTicks: WANDER_TIMEOUT_TICKS,
    dragSensitivity: DRAG_SENSITIVITY,
    dragThreshold: DRAG_THRESHOLD,
    panSpeed: PAN_SPEED,
    zoomSensitivity: ZOOM_SENSITIVITY,
    preferredPlotBias: PREFERRED_PLOT_BIAS,
    ...runtimeOverrides,
  };
}
