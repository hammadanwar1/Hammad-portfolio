import { useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

// Motion spec 04 — section reveals, scoped to one section:
// - `[data-reveal]` fades up as it enters; `data-reveal="stagger"` animates its children instead.
// - `[data-split]` headings rise line by line from a mask.
export default function useReveal() {
  const scope = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('[data-reveal]', scope.current).forEach((el) => {
          const targets = el.dataset.reveal === 'stagger' ? el.children : el
          gsap.from(targets, {
            y: 60,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: 'top 80%' },
          })
        })

        gsap.utils.toArray('[data-split]', scope.current).forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 100,
                stagger: 0.1,
                scrollTrigger: { trigger: el, start: 'top 85%' },
              }),
          })
        })
      })
    },
    { scope },
  )

  return scope
}
