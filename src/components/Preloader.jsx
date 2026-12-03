import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { startScroll } from '../hooks/useSmoothScroll.js'

const WORD = 'HAMMAD'

// Counter 000 → 100 while the name rises, then the panel wipes up and the hero intro starts.
export default function Preloader({ onDone }) {
  const root = useRef(null)
  const num = useRef(null)

  useGSAP(
    () => {
      const html = document.documentElement
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(root.current, { display: 'none' })
        onDone(true)
        return
      }

      html.classList.add('is-loading')
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
      window.scrollTo(0, 0)

      const count = { v: 0 }
      const finish = () => {
        html.classList.remove('is-loading')
        startScroll()
        onDone(true)
      }

      gsap
        .timeline()
        .from('.preloader__char', { yPercent: 120, stagger: 0.06, duration: 1 }, 0.1)
        .to(
          count,
          {
            v: 100,
            duration: 2,
            ease: 'power3.inOut',
            onUpdate: () => (num.current.textContent = String(Math.round(count.v)).padStart(3, '0')),
          },
          0,
        )
        .to('.preloader__bar i', { scaleX: 1, duration: 2, ease: 'power3.inOut' }, 0)
        .to('.preloader__char', { yPercent: -120, stagger: 0.04, duration: 0.6, ease: 'expo.in' }, 2.1)
        .to('.preloader__meta, .preloader__bar', { opacity: 0, duration: 0.4 }, 2.1)
        .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, 2.6)
        .call(finish, null, 2.85)
        .set(root.current, { display: 'none' })

      return () => html.classList.remove('is-loading')
    },
    { scope: root },
  )

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <div className="preloader__word">
        {[...WORD].map((c, i) => (
          <span key={i} className="preloader__mask">
            <span className="preloader__char">{c}</span>
          </span>
        ))}
      </div>
      <div className="preloader__meta">
        <span>Portfolio — Front-End UI Developer</span>
        <span ref={num} className="preloader__num">000</span>
      </div>
      <div className="preloader__bar">
        <i />
      </div>
    </div>
  )
}
