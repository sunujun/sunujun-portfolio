export const STEP = 72
export const DEPTH = 1496
const FOCAL_LENGTH = 680
const PERIOD = 1200

export function gridOffset(elapsed: number) {
  return ((elapsed % PERIOD) / PERIOD) * STEP
}

export function project(depth: number) {
  return {
    scale: FOCAL_LENGTH / (FOCAL_LENGTH + depth),
    alpha: 0.55 * Math.max(0, 1 - depth / DEPTH) ** 1.6,
  }
}
