import { useLayoutEffect, useRef } from 'react'

// Shrinks an element's font-size so its widest line (each `lineSelector` child, or the
// element itself) fits inside the element's width. Never grows past the CSS size.
// Re-measures on resize and once the web fonts have loaded.
export default function useFitText(lineSelector) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const fit = () => {
      el.style.fontSize = ''
      const available = el.clientWidth
      const lines = lineSelector ? [...el.querySelectorAll(lineSelector)] : [el]
      const widest = Math.max(...lines.map((l) => l.scrollWidth))
      if (widest > available) {
        const size = parseFloat(getComputedStyle(el).fontSize)
        el.style.fontSize = `${Math.floor(size * (available / widest) * 0.98)}px`
      }
    }

    fit()
    document.fonts?.ready.then(fit)
    // Only width changes matter; fitting itself changes the height.
    let lastWidth = 0
    const ro = new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width)
      if (w === lastWidth) return
      lastWidth = w
      fit()
    })
    ro.observe(el.parentElement)
    return () => ro.disconnect()
  }, [lineSelector])

  return ref
}
