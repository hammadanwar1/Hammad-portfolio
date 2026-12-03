import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const HOVER = 'a, button, [data-cursor]'

// Pointer-only effects, all in one place:
// - dot + trailing ring cursor; the ring grows over links and shows `data-cursor` text
// - [data-magnetic] elements pull toward the pointer
// - [data-tilt] elements tilt in 3D under the pointer
// - .spot cards get a spotlight that follows the pointer (--mx / --my)
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useGSAP(() => {
    gsap
      .matchMedia()
      .add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const html = document.documentElement
        html.classList.add('has-cursor')

        const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' })
        const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' })
        const rx = gsap.quickTo(ring.current, 'x', { duration: 0.55, ease: 'power3' })
        const ry = gsap.quickTo(ring.current, 'y', { duration: 0.55, ease: 'power3' })

        let tilted = null
        const untilt = () => {
          if (!tilted) return
          gsap.to(tilted, { rotateX: 0, rotateY: 0, duration: 1, ease: 'elastic.out(1, 0.5)' })
          tilted = null
        }

        const onMove = (e) => {
          gsap.set([dot.current, ring.current], { autoAlpha: 1 })
          dx(e.clientX)
          dy(e.clientY)
          rx(e.clientX)
          ry(e.clientY)

          const target = e.target instanceof Element ? e.target : null

          const spot = target?.closest('.spot')
          if (spot) {
            const r = spot.getBoundingClientRect()
            spot.style.setProperty('--mx', `${e.clientX - r.left}px`)
            spot.style.setProperty('--my', `${e.clientY - r.top}px`)
          }

          const tilt = target?.closest('[data-tilt]')
          if (tilt !== tilted) untilt()
          if (tilt) {
            tilted = tilt
            const r = tilt.getBoundingClientRect()
            const px = (e.clientX - r.left) / r.width - 0.5
            const py = (e.clientY - r.top) / r.height - 0.5
            const max = Number(tilt.dataset.tilt) || 10
            gsap.to(tilt, {
              rotateY: px * max,
              rotateX: -py * max,
              transformPerspective: 1000,
              duration: 0.6,
              ease: 'power3.out',
            })
          }
        }

        const onOver = (e) => {
          const t = e.target instanceof Element ? e.target.closest(HOVER) : null
          const text = t?.dataset.cursor || ''
          label.current.textContent = text
          ring.current.classList.toggle('is-hover', !!t)
          ring.current.classList.toggle('is-label', !!text)
        }
        const onDown = () => ring.current.classList.add('is-down')
        const onUp = () => ring.current.classList.remove('is-down')
        const onLeave = () => gsap.set([dot.current, ring.current], { autoAlpha: 0 })

        window.addEventListener('pointermove', onMove)
        document.addEventListener('pointerover', onOver)
        window.addEventListener('pointerdown', onDown)
        window.addEventListener('pointerup', onUp)
        html.addEventListener('mouseleave', onLeave)

        const magnets = gsap.utils.toArray('[data-magnetic]').map((el) => {
          const strength = Number(el.dataset.magnetic) || 0.35
          const mx = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' })
          const my = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' })
          const move = (e) => {
            const r = el.getBoundingClientRect()
            mx((e.clientX - r.left - r.width / 2) * strength)
            my((e.clientY - r.top - r.height / 2) * strength)
          }
          const reset = () => {
            gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.4)' })
          }
          el.addEventListener('pointermove', move)
          el.addEventListener('pointerleave', reset)
          return () => {
            el.removeEventListener('pointermove', move)
            el.removeEventListener('pointerleave', reset)
          }
        })

        return () => {
          html.classList.remove('has-cursor')
          window.removeEventListener('pointermove', onMove)
          document.removeEventListener('pointerover', onOver)
          window.removeEventListener('pointerdown', onDown)
          window.removeEventListener('pointerup', onUp)
          html.removeEventListener('mouseleave', onLeave)
          magnets.forEach((off) => off())
        }
      })
  })

  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        <span ref={label} />
      </div>
    </>
  )
}
