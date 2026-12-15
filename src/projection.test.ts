import { expect, it } from 'vitest'
import { DEPTH, STEP, gridOffset, project } from './projection'

it('moves each line by one cell every 1.2 seconds and loops without accumulating drift', () => {
  expect(gridOffset(0)).toBe(0)
  expect(gridOffset(600)).toBe(STEP / 2)
  expect(gridOffset(1200)).toBe(0)
  expect(gridOffset(3000)).toBe(STEP / 2)
})

it('shrinks and fades the projected grid toward the horizon', () => {
  expect(project(0)).toEqual({ scale: 1, alpha: 0.55 })
  expect(project(680).scale).toBe(0.5)
  expect(project(680).alpha).toBeLessThan(project(0).alpha)
  expect(project(DEPTH).scale).toBeGreaterThan(0)
  expect(project(DEPTH).alpha).toBe(0)
  expect(project(DEPTH + STEP).alpha).toBe(0)
})
