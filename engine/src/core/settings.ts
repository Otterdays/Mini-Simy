// [TRACE: ENGINE_LAYOUT.md]
// Runtime toggles for visual options.

export interface SettingsState {
  groundGridVisible: boolean;
}

let settings: SettingsState = {
  groundGridVisible: false,
};

export function getSettings(): SettingsState {
  return { ...settings };
}

export function setGroundGridVisible(visible: boolean): void {
  settings.groundGridVisible = visible;
}

export function toggleGroundGrid(): boolean {
  settings.groundGridVisible = !settings.groundGridVisible;
  return settings.groundGridVisible;
}
