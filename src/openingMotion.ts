export const beats = [
  { at: 0, phase: 'mobile' },
  { at: 1450, phase: 'release' },
  { at: 3000, phase: 'reveal' },
  { at: 3930, phase: 'done' },
] as const

type Rect = Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>

// Align centres so corners can shrink into the smaller registration marks.
export function cornerTravel(start: Rect, target: Rect) {
  return {
    x: target.left - start.left + (target.width - start.width) / 2,
    y: target.top - start.top + (target.height - start.height) / 2,
  }
}

export function skipsOpening(key: string) {
  return ['Escape', 'Tab', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'End', 'Home'].includes(key)
}
