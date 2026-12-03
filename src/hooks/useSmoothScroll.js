import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Shared Lenis instance so the menu can pause scrolling and jump to sections.
let lenis = null

export function stopScroll() {
  lenis?.stop()
  document.body.style.overflow = 'hidden'
}

export function startScroll() {
  lenis?.start()
  document.body.style.overflow = ''
}

export function scrollToHash(hash) {
  const target = document.querySelector(hash)
  if (!target) return
  if (lenis) lenis.scrollTo(target, { force: true })
  else target.scrollIntoView()
}

// Lenis smooth scroll driven by GSAP's ticker so ScrollTrigger stays in sync.
// Skipped entirely for users who prefer reduced motion.
export default function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    lenis = new Lenis({ anchors: true, lerp: 0.09 })
    // The preloader holds the page still until its intro finishes.
    if (document.documentElement.classList.contains('is-loading')) lenis.stop()
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenis = null
    }
  }, [])
}
