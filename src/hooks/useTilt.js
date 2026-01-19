import { useEffect, useRef } from 'react'

/**
 * Lightweight card tilt/parallax (pointer-based). Adds inline transform.
 * Respects prefers-reduced-motion automatically (no-op).
 */
export function useTilt ({ max = 8 } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (reduce) return

    let raf = 0
    function onMove (e) {
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      const rx = (py - 0.5) * -max
      const ry = (px - 0.5) * max

      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.transform = `translateY(-10px) scale(1.012) rotateX(${rx}deg) rotateY(${ry}deg)`
      })
    }

    function onLeave () {
      cancelAnimationFrame(raf)
      el.style.transform = ''
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [max])

  return ref
}

