// [TRACE: ENGINE_LAYOUT.md, TICKETS.md]
import type { Plot, PlotBounds } from "@/core/types";

const plots: Plot[] = [];

export function createDefaultPlots(): Plot[] {
  const defs: Array<[number, number, number, number]> = [
    [-15, -15, 10, 10],
    [0, -15, 10, 10],
    [15, -15, 10, 10],
    [-15, 0, 10, 10],
    [0, 0, 10, 10],
    [15, 0, 10, 10],
    [-15, 15, 10, 10],
    [0, 15, 10, 10],
    [15, 15, 10, 10],
  ];
  plots.length = 0;
  preferredPlotId = null;
  defs.forEach(([x, z, w, d], i) => {
    plots.push({
      id: `plot-${i}`,
      bounds: { x, z, width: w, depth: d },
      selected: false,
      preferred: false,
      ownerTag: "",
    });
  });
  return plots;
}

export function getPlots(): Plot[] {
  return plots;
}

export function getPlotById(id: string): Plot | null {
  return plots.find((p) => p.id === id) ?? null;
}

export function getPlotAt(worldX: number, worldZ: number): Plot | null {
  for (const p of plots) {
    const { x, z, width, depth } = p.bounds;
    if (
      worldX >= x &&
      worldX <= x + width &&
      worldZ >= z &&
      worldZ <= z + depth
    ) {
      return p;
    }
  }
  return null;
}

export function setPlotSelected(plotId: string, selected: boolean): void {
  plots.forEach((p) => {
    p.selected = p.id === plotId ? selected : false;
  });
}

let preferredPlotId: string | null = null;

export function setPlotPreferred(plotId: string | null): void {
  plots.forEach((p) => {
    p.preferred = p.id === (plotId ?? "") ? true : false;
  });
  preferredPlotId = plotId;
}

export function getPreferredPlotId(): string | null {
  return preferredPlotId;
}
