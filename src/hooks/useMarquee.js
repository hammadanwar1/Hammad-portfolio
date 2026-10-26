import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

// Motion spec 03 — loops a track that renders its content twice by sliding it half its width.
// `direction` -1 moves left, 1 moves right. With `velocity`, scrolling speeds the loop up
// and skews the track's parent (the band) in the scroll direction.
export default function useMarquee({ direction = -1, duration = 20, velocity = false } = {}) {
  const track = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const loop = gsap.fromTo(
          track.current,
          { xPercent: direction < 0 ? 0 : -50 },
          { xPercent: direction < 0 ? -50 : 0, duration, ease: 'none', repeat: -1 },
        )
        if (!velocity) return

        const band = track.current.parentElement
        ScrollTrigger.create({
          onUpdate: (self) => {
            const v = self.getVelocity() / 300
            // Each burst eases back to normal speed / no skew once scrolling stops.
            gsap.to(loop, {
              timeScale: 1 + Math.abs(v),
              duration: 0.3,
              overwrite: true,
              onComplete: () => gsap.to(loop, { timeScale: 1, duration: 0.8, ease: 'power3.out' }),
            })
            gsap.to(band, {
              skewX: gsap.utils.clamp(-8, 8, v),
              duration: 0.3,
              overwrite: true,
              onComplete: () => gsap.to(band, { skewX: 0, duration: 0.8, ease: 'power3.out' }),
            })
          },
        })
      })
    },
    { scope: track },
  )

  return track
}
