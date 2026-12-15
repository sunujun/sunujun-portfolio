import { expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { beats, cornerTravel, skipsOpening } from './openingMotion'

it('shows app development first and finishes the intro within four seconds', () => {
  expect(beats.map((step) => step.phase)).toEqual(['mobile', 'web', 'reveal', 'done'])
  const [mobile, web, reveal, done] = beats.map((step) => step.at)
  expect(mobile).toBe(0)
  expect(web - mobile).toBeGreaterThanOrEqual(1200)
  expect(reveal - web).toBeGreaterThanOrEqual(1250)
  expect(done - reveal).toBeGreaterThanOrEqual(750)
  expect(done).toBeLessThanOrEqual(4000)
})

it('lands every corner on the center of its matching artwork marker, including mobile layouts', () => {
  expect(
    cornerTravel(
      { left: 10, top: 20, width: 36, height: 36 },
      { left: 100, top: 460, width: 12, height: 12 },
    ),
  ).toEqual({ x: 78, y: 428 })
  expect(
    cornerTravel(
      { left: 900, top: 440, width: 40, height: 40 },
      { left: 740, top: 90, width: 14, height: 14 },
    ),
  ).toEqual({ x: -173, y: -363 })
})

it('keeps jump links, keyboard navigation and dismissal immediately available', () => {
  for (const key of ['Tab', 'Escape', 'ArrowDown', 'PageDown', ' ', 'End'])
    expect(skipsOpening(key)).toBe(true)
  expect(skipsOpening('Shift')).toBe(false)
  const html = renderToString(<App />)
  expect(html).toContain('인트로 건너뛰기')
  expect(html).toContain('인트로 다시 보기')
  expect(html).toContain('<em>React Native</em>로')
  expect(html).toContain('<em>React</em>로')
  expect(html).toContain('<span>앱을 만들고,</span><span>웹도 만듭니다.</span>')
  expect(html.match(/<h1\b/g)).toHaveLength(1)
  expect(html).toContain('href="#web"')
})
