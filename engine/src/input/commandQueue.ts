// [TRACE: ENGINE_LAYOUT.md]

import type { ICommand } from "@/core/types";

const queue: ICommand[] = [];

export function enqueue(command: ICommand): void {
  queue.push(command);
}

export function drain(): ICommand[] {
  const out = queue.slice();
  queue.length = 0;
  return out;
}
