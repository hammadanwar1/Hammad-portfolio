import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const HOVER_TARGETS = 'a, button, .project'

// Motion spec 08: a dot cursor that grows over links/projects, and buttons that pull
// toward the pointer. Only on devices with a precise pointer and motion allowed.
export default function Cursor() {
  const dot = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const xTo = gsap.quickTo(dot.current, 'x', { duration: 0.2, ease: 'power3' })
      const yTo = gsap.quickTo(dot.current, 'y', { duration: 0.2, ease: 'power3' })
      const grow = gsap.to(dot.current, { scale: 3, duration: 0.4, ease: 'power3.out', paused: true })

      const onMove = (e) => {
        gsap.set(dot.current, { autoAlpha: 1 })
        xTo(e.clientX)
        yTo(e.clientY)
      }
      const onOver = (e) => (e.target.closest(HOVER_TARGETS) ? grow.play() : grow.reverse())
      const onLeave = () => gsap.set(dot.current, { autoAlpha: 0 })

      window.addEventListener('mousemove', onMove)
      document.addEventListener('mouseover', onOver)
      document.documentElement.addEventListener('mouseleave', onLeave)

      // Magnetic buttons.
      const cleanups = gsap.utils.toArray('.btn').map((btn) => {
        const bx = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3' })
        const by = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3' })
        const move = (e) => {
          const r = btn.getBoundingClientRect()
          bx((e.clientX - r.left - r.width / 2) * 0.35)
          by((e.clientY - r.top - r.height / 2) * 0.35)
        }
        const reset = () => {
          bx(0)
          by(0)
        }
        btn.addEventListener('mousemove', move)
        btn.addEventListener('mouseleave', reset)
        return () => {
          btn.removeEventListener('mousemove', move)
          btn.removeEventListener('mouseleave', reset)
        }
      })

      return () => {
        window.removeEventListener('mousemove', onMove)
        document.removeEventListener('mouseover', onOver)
        document.documentElement.removeEventListener('mouseleave', onLeave)
        cleanups.forEach((fn) => fn())
      }
    })
  })

  return <div ref={dot} className="cursor" aria-hidden="true" />
}
