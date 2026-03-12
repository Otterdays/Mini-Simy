// [TRACE: ARCHITECTURE.md, ENGINE_LAYOUT.md]

export type SimSpeed = 0 | 1 | 2 | 4;

export interface ClockState {
  day: number;
  hour: number;
  minute: number;
  speed: SimSpeed;
  /** 0–1 normalized day progress (0=midnight, 0.5=noon) */
  dayProgress: number;
}

export type ActorState = "idle" | "wander";

export interface Actor {
  id: string;
  x: number;
  z: number;
  targetX: number;
  targetZ: number;
  state: ActorState;
  speed: number;
}

export interface PlotBounds {
  x: number;
  z: number;
  width: number;
  depth: number;
}

export interface Plot {
  id: string;
  bounds: PlotBounds;
  selected: boolean;
  preferred: boolean;
  ownerTag: string;
}

export interface SimSnapshot {
  clock: ClockState;
  tickCount: number;
  tickRate: number;
  actors: Actor[];
  plots: Plot[];
  selectedPlotId: string | null;
  preferredPlotId: string | null;
}

export type CommandType =
  | "Pause"
  | "Resume"
  | "SetSpeed"
  | "TogglePause"
  | "SelectPlot"
  | "MarkPreferredPlot"
  | "ResetSession";

export interface ICommand {
  type: CommandType;
  payload?: number | string;
}
