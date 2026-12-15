import { useLayoutEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { OpeningGrid } from './OpeningGrid'
import { beats, cornerTravel, skipsOpening } from './openingMotion'
import './opening.css'

const corners = ['tl', 'tr', 'bl', 'br'] as const

function alignCorners(frame: HTMLDivElement) {
  const measures = corners.map((position) => {
    const corner = frame.querySelector<HTMLElement>('.' + position)!
    const marker = document.querySelector<HTMLElement>('.device .plus.' + position)!
    return { corner, ...cornerTravel(corner.getBoundingClientRect(), marker.getBoundingClientRect()) }
  })
  for (const { corner, x, y } of measures) {
    corner.style.setProperty('--move-x', x + 'px')
    corner.style.setProperty('--move-y', y + 'px')
  }
}

export function Opening({ finish }: { finish: () => void }) {
  const frame = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const root = document.documentElement
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!root.dataset.opening || motion.matches || window.scrollY > 1) {
      finish()
      return
    }

    const abort = new AbortController()
    const { signal } = abort
    const stop = () => {
      abort.abort()
      finish()
    }
    const timers = beats.map(({ at, phase }) => {
      function enter() {
        if (signal.aborted) return
        if (phase === 'done') return stop()
        if (phase === 'reveal') alignCorners(frame.current!)
        root.dataset.opening = phase
      }
      if (!at) {
        enter()
        return
      }
      return window.setTimeout(enter, at)
    })
    const passive = { signal, passive: true }
    window.addEventListener('wheel', stop, passive)
    window.addEventListener('touchmove', stop, passive)
    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY > 1) stop()
      },
      passive,
    )
    window.addEventListener('hashchange', stop, { signal })
    window.addEventListener('pagehide', stop, { signal })
    window.addEventListener(
      'keydown',
      (e) => {
        if (skipsOpening(e.key)) stop()
      },
      { signal },
    )
    window.addEventListener(
      'pointerdown',
      (e) => {
        if ((e.target as Element).closest('.top')) stop()
      },
      { signal },
    )
    motion.addEventListener('change', stop, { signal })
    document.addEventListener(
      'visibilitychange',
      () => {
        if (document.hidden) stop()
      },
      { signal },
    )
    return () => {
      abort.abort()
      timers.forEach(clearTimeout)
    }
  }, [finish])

  return (
    <div className="opening">
      <div className="opening-backdrop" aria-hidden="true">
        <OpeningGrid />
      </div>
      <div className="opening-frame" ref={frame} aria-hidden="true">
        {corners.map((position) => (
          <i key={position} className={'opening-corner ' + position} />
        ))}
        <div className="opening-words">
          <div className="opening-line">
            <div className="opening-reel">
              <span>
                <em>React</em>로
              </span>
              <span>
                <em>React Native</em>로
              </span>
            </div>
          </div>
          <div className="opening-line">
            <div className="opening-reel">
              <span>웹을 만들고,</span>
              <span>앱을 만듭니다.</span>
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="opening-skip" onClick={finish} aria-label="인트로 건너뛰기">
        건너뛰기 <ArrowRight size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
