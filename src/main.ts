// [TRACE: ENGINE_LAYOUT.md]
import { init, start, stop } from "@/app/gameLoop";
import { panCamera, zoomCamera, raycastToGround } from "@/render/rendererRoot";
import { enqueue } from "@/input/commandQueue";
import { getPlotAt } from "@/world/plots";
import { loadRuntimeConfig, getDefaultConfig } from "@/core/config";
import { setMousePosition } from "@/input/mouseState";
import { initSettingsMenu } from "@/ui/settingsMenu";

const canvas = document.getElementById("canvas") as HTMLCanvasElement;
const hudId = "hud";

async function run(): Promise<void> {
  if (!canvas) throw new Error("Canvas not found");
  await loadRuntimeConfig();
  init(canvas, hudId);
  initSettingsMenu();
  start();
}

run();

window.addEventListener("beforeunload", () => stop());

document.addEventListener("keydown", (e) => {
  const cfg = getDefaultConfig();
  if (e.key === "ArrowLeft" || e.key === "a") panCamera(-cfg.panSpeed, 0);
  if (e.key === "ArrowRight" || e.key === "d") panCamera(cfg.panSpeed, 0);
  if (e.key === "ArrowUp" || e.key === "w") panCamera(0, -cfg.panSpeed);
  if (e.key === "ArrowDown" || e.key === "s") panCamera(0, cfg.panSpeed);
  if (e.key === " ") {
    e.preventDefault();
    enqueue({ type: "TogglePause" });
  }
  if (e.key === "r") enqueue({ type: "Resume" });
  if (e.key === "1") enqueue({ type: "SetSpeed", payload: 1 });
  if (e.key === "2") enqueue({ type: "SetSpeed", payload: 2 });
  if (e.key === "4") enqueue({ type: "SetSpeed", payload: 4 });
  if (e.key === "m" || e.key === "M") enqueue({ type: "MarkPreferredPlot" });
  if (e.key === "Escape") enqueue({ type: "ResetSession" });
});

canvas.addEventListener("wheel", (e) => {
  e.preventDefault();
  zoomCamera(e.deltaY * getDefaultConfig().zoomSensitivity);
}, { passive: false });

let dragThreshold = getDefaultConfig().dragThreshold;
let dragSensitivity = getDefaultConfig().dragSensitivity;
let isMouseDown = false;
let didDrag = false;
let lastMouseX = 0;
let lastMouseY = 0;

canvas.addEventListener("mousedown", (e) => {
  if (e.button !== 0) return;
  dragThreshold = getDefaultConfig().dragThreshold;
  dragSensitivity = getDefaultConfig().dragSensitivity;
  isMouseDown = true;
  didDrag = false;
  lastMouseX = e.clientX;
  lastMouseY = e.clientY;
});

canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  const over = e.clientX >= rect.left && e.clientX <= rect.right &&
    e.clientY >= rect.top && e.clientY <= rect.bottom;
  setMousePosition(e.clientX, e.clientY, over);
  if (!isMouseDown) return;
  const dx = e.clientX - lastMouseX;
  const dy = e.clientY - lastMouseY;
  if (!didDrag && (Math.abs(dx) > dragThreshold || Math.abs(dy) > dragThreshold)) {
    didDrag = true;
  }
  if (didDrag) {
    panCamera(-dx * dragSensitivity, -dy * dragSensitivity);
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  }
});

canvas.addEventListener("mouseup", (e) => {
  if (e.button !== 0) return;
  if (!didDrag && isMouseDown) {
    const hit = raycastToGround(e.clientX, e.clientY);
    if (hit) {
      const plot = getPlotAt(hit.x, hit.z);
      enqueue({ type: "SelectPlot", payload: plot?.id ?? "" });
    }
  }
  isMouseDown = false;
});

canvas.addEventListener("mouseleave", () => {
  isMouseDown = false;
  setMousePosition(-1, -1, false);
});
