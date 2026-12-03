import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import useReveal from '../hooks/useReveal.js'
import { processSteps, services } from '../data/content.js'
import { SectionLabel } from './ui.jsx'
import { pad } from '../lib/pad.js'

const ICONS = ['</>', '◐', '∿']

export default function Services() {
  const scope = useReveal()

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        // Sticky stack: each card shrinks and dims as the next one slides over it.
        const cards = gsap.utils.toArray('.scard', scope.current)
        cards.slice(0, -1).forEach((card, i) => {
          gsap.to(card.querySelector('.scard__inner'), {
            scale: 0.9 + i * 0.03,
            filter: 'brightness(0.55)',
            ease: 'none',
            scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true },
          })
        })

        gsap.fromTo(
          '.process__fill',
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.process', start: 'top 85%', end: 'bottom 55%', scrub: true },
          },
        )
        gsap.from('.process__step', {
          y: 40,
          opacity: 0,
          stagger: 0.12,
          scrollTrigger: { trigger: '.process', start: 'top 85%' },
        })
      })
    },
    { scope },
  )

  return (
    <section id="services" ref={scope} className="section services">
      <div className="container">
        <div className="section__head">
          <div>
            <SectionLabel index="05">Services</SectionLabel>
            <h2 className="title" data-split>
              What I <em>do</em> best
            </h2>
          </div>
          <p className="section__intro" data-reveal>
            From design handoff to the last micro-interaction — I own the front-end so your product looks and feels
            exactly as designed.
          </p>
        </div>

        <div className="stack">
          {services.map((s, i) => (
            <article key={s.title} className={`scard ${s.featured ? 'scard--featured' : ''}`} style={{ '--i': i }}>
              <div className="scard__inner spot">
                <div className="scard__top">
                  <span className="scard__num">{pad(i + 1)}</span>
                  <span className="scard__icon" aria-hidden="true">
                    {ICONS[i]}
                  </span>
                </div>
                <h3 className="scard__title">{s.title}</h3>
                <p className="scard__text">{s.text}</p>
                <ul className="scard__points">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="process">
          <span className="process__rail" aria-hidden="true">
            <span className="process__fill" />
          </span>
          <ol>
            {processSteps.map((step, i) => (
              <li key={step} className="process__step">
                <span className="process__dot">{pad(i + 1)}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
