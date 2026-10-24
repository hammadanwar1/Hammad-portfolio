import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

// Fades/slides every `[data-reveal]` child of the section in when it scrolls into view.
export default function useReveal() {
  const scope = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-reveal]', {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: scope.current, start: 'top 75%' },
        })
      })
    },
    { scope },
  )

  return scope
}
