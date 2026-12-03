import { useEffect, useRef } from 'react'

// Soft colour blobs drifting behind the page (and leaning toward the pointer),
// with a faint grid and film grain on top.
const BLOBS = [
  { rgb: '124,92,255', a: 0.28, r: 0.55, sx: 0.00021, sy: 0.00017, ox: 0.15, oy: 0.25 },
  { rgb: '61,224,255', a: 0.18, r: 0.45, sx: 0.00017, sy: 0.00023, ox: 0.85, oy: 0.2 },
  { rgb: '200,255,61', a: 0.1, r: 0.35, sx: 0.00025, sy: 0.00015, ox: 0.65, oy: 0.85 },
  { rgb: '255,79,216', a: 0.14, r: 0.4, sx: 0.00013, sy: 0.00019, ox: 0.25, oy: 0.9 },
]

export default function Background() {
  const canvas = useRef(null)

  useEffect(() => {
    const c = canvas.current
    const ctx = c.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const SCALE = 0.4 // render small; CSS stretches it, which blurs for free
    let w = 0
    let h = 0
    let raf = 0
    const m = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 }

    const resize = () => {
      w = c.width = Math.ceil(window.innerWidth * SCALE)
      h = c.height = Math.ceil(window.innerHeight * SCALE)
    }
    const onMove = (e) => {
      m.tx = e.clientX / window.innerWidth
      m.ty = e.clientY / window.innerHeight
    }

    const draw = (t = 0) => {
      m.x += (m.tx - m.x) * 0.03
      m.y += (m.ty - m.y) * 0.03
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      BLOBS.forEach((b, i) => {
        const dir = i % 2 ? 1 : -1
        const x = (b.ox + Math.sin(t * b.sx + i) * 0.18 + (m.x - 0.5) * 0.2 * dir) * w
        const y = (b.oy + Math.cos(t * b.sy + i * 2) * 0.16 + (m.y - 0.5) * 0.2) * h
        const r = b.r * Math.max(w, h)
        const g = ctx.createRadialGradient(x, y, 0, x, y, r)
        g.addColorStop(0, `rgba(${b.rgb},${b.a})`)
        g.addColorStop(1, `rgba(${b.rgb},0)`)
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
      })
      if (!still) raf = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div className="bg" aria-hidden="true">
      <canvas ref={canvas} className="bg__canvas" />
      <div className="bg__grid" />
      <div className="bg__noise" />
    </div>
  )
}
