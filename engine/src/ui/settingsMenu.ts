// [TRACE: ENGINE_LAYOUT.md]
import { getSettings, setGroundGridVisible } from "@/core/settings";

let panel: HTMLElement | null = null;
let gridCheckbox: HTMLInputElement | null = null;

function createPanel(): HTMLElement {
  const div = document.createElement("div");
  div.id = "settings-panel";
  div.innerHTML = `
    <div class="settings-panel-inner">
      <h3>Settings</h3>
      <label class="settings-row">
        <input type="checkbox" id="settings-grid" />
        <span>Ground grid</span>
      </label>
      <p class="settings-hint">Press G to close</p>
    </div>
  `;
  div.className = "settings-panel";
  return div;
}

function syncCheckbox(): void {
  if (!gridCheckbox) return;
  gridCheckbox.checked = getSettings().groundGridVisible;
}

export function initSettingsMenu(): void {
  if (panel) return;
  const style = document.createElement("style");
  style.textContent = `
    .settings-panel {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.4);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 100;
      pointer-events: auto;
    }
    .settings-panel.visible { display: flex; }
    .settings-panel-inner {
      background: #1e1e2e;
      border: 1px solid #444;
      border-radius: 8px;
      padding: 16px 24px;
      min-width: 200px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.5);
    }
    .settings-panel h3 {
      color: #eee;
      font: 14px sans-serif;
      margin-bottom: 12px;
    }
    .settings-row {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #ccc;
      font: 12px sans-serif;
      cursor: pointer;
    }
    .settings-row input { cursor: pointer; }
    .settings-hint {
      color: #666;
      font: 11px sans-serif;
      margin-top: 12px;
    }
  `;
  document.head.appendChild(style);

  panel = createPanel();
  document.body.appendChild(panel);

  gridCheckbox = panel.querySelector("#settings-grid");
  if (gridCheckbox) {
    gridCheckbox.checked = getSettings().groundGridVisible;
    gridCheckbox.addEventListener("change", () => {
      setGroundGridVisible(gridCheckbox!.checked);
    });
  }

  panel.addEventListener("click", (e) => {
    if (e.target === panel) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "g" || e.key === "G") {
      if (panel?.classList.contains("visible")) {
        close();
      } else {
        open();
      }
      e.preventDefault();
    }
  });
}

function open(): void {
  if (!panel) return;
  panel.classList.add("visible");
  syncCheckbox();
}

function close(): void {
  if (!panel) return;
  panel.classList.remove("visible");
}
