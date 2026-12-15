import { useEffect, useRef } from 'react'
import { DEPTH, STEP, gridOffset, project } from './projection'

const ink = (alpha: number) => `rgba(145,175,88,${alpha})`

export function OpeningGrid() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const start = performance.now()
    let width = 0
    let half = 0
    let frame = 0
    let rays: Path2D
    let fade: CanvasGradient

    // Mirror one plane across the horizon. Only the horizontal lines move.
    const draw = (time: number) => {
      if (!width || !half || document.hidden) return
      const offset = motion.matches ? 0 : gridOffset(Math.max(0, time - start))
      ctx.clearRect(0, 0, width, half * 2)
      ctx.lineWidth = 1.4
      for (const direction of [1, -1]) {
        ctx.save()
        ctx.translate(0, half)
        ctx.scale(1, direction)
        ctx.strokeStyle = fade
        ctx.stroke(rays)
        for (let depth = STEP - offset; depth < DEPTH; depth += STEP) {
          const { scale, alpha } = project(depth)
          ctx.strokeStyle = ink(alpha)
          ctx.beginPath()
          ctx.moveTo(0, half * scale)
          ctx.lineTo(width, half * scale)
          ctx.stroke()
        }
        ctx.restore()
      }
      if (!motion.matches) frame = requestAnimationFrame(draw)
    }

    const refresh = () => {
      cancelAnimationFrame(frame)
      draw(performance.now())
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      half = canvas.clientHeight / 2
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(half * 2 * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      fade = ctx.createLinearGradient(0, half, 0, 0)
      for (let i = 0; i <= 16; i++) {
        const { scale, alpha } = project((DEPTH * i) / 16)
        fade.addColorStop(1 - scale, ink(alpha))
      }

      const far = project(DEPTH).scale
      const count = Math.ceil(width / (2 * STEP * far))
      rays = new Path2D()
      for (let i = -count; i <= count; i++) {
        rays.moveTo(width / 2 + i * STEP, half)
        rays.lineTo(width / 2 + i * STEP * far, half * far)
      }
      refresh()
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    document.addEventListener('visibilitychange', refresh)
    motion.addEventListener('change', refresh)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', refresh)
      motion.removeEventListener('change', refresh)
    }
  }, [])

  return <canvas ref={ref} className="opening-grid" aria-hidden="true" />
}
