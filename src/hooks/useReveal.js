import { useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

// Scroll reveals scoped to one section:
// - [data-reveal] fades up; data-reveal="stagger" animates its children instead.
// - [data-split] headings rise line by line from a mask.
// - [data-words] paragraphs light up word by word as you scroll (scrubbed).
// - [data-parallax="-20"] drifts by that many percent while crossing the viewport.
export default function useReveal() {
  const scope = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const q = (sel) => gsap.utils.toArray(sel, scope.current)

        q('[data-reveal]').forEach((el) => {
          const targets = el.dataset.reveal === 'stagger' ? el.children : el
          gsap.from(targets, {
            y: 60,
            opacity: 0,
            duration: 1.1,
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: 'top 88%' },
          })
        })

        q('[data-split]').forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                rotate: 2,
                stagger: 0.1,
                duration: 1.3,
                scrollTrigger: { trigger: el, start: 'top 86%' },
              }),
          })
        })

        q('[data-words]').forEach((el) => {
          SplitText.create(el, {
            type: 'words',
            autoSplit: true,
            onSplit: (self) =>
              gsap.fromTo(
                self.words,
                { opacity: 0.12 },
                {
                  opacity: 1,
                  stagger: 0.1,
                  ease: 'none',
                  scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true },
                },
              ),
          })
        })

        q('[data-parallax]').forEach((el) => {
          gsap.to(el, {
            yPercent: Number(el.dataset.parallax),
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })
      })
    },
    { scope },
  )

  return scope
}
