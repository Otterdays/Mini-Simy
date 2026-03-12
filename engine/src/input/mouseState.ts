// [TRACE: ENGINE_LAYOUT.md]
// Mouse position for hover feedback; updated on mousemove.

let clientX = -1;
let clientY = -1;
let isOverCanvas = false;

export function setMousePosition(x: number, y: number, over: boolean): void {
  clientX = x;
  clientY = y;
  isOverCanvas = over;
}

export function getMousePosition(): { x: number; y: number; over: boolean } {
  return { x: clientX, y: clientY, over: isOverCanvas };
}
