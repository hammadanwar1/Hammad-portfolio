import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import useReveal from '../hooks/useReveal.js'
import SectionTitle from './SectionTitle.jsx'
import Swap from './Swap.jsx'
import { processSteps, services } from '../data/content.js'

export default function Services() {
  const scope = useReveal()

  // The glowing dot travels along the process line while the card is on screen.
  useGSAP(
    () => {
      gsap.matchMedia().add('(min-width: 769px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.to('.process__mover', {
          left: '100%',
          xPercent: -100,
          ease: 'none',
          scrollTrigger: { trigger: '.process', start: 'top 85%', end: 'bottom 35%', scrub: true },
        })
      })
    },
    { scope },
  )

  return (
    <section id="services" ref={scope} className="section">
      <span className="section-glow section-glow--right" aria-hidden="true" />
      <span className="big-number" aria-hidden="true">05</span>

      <div className="container">
        <header className="section-head">
          <SectionTitle index="05" label="What I do" title={<>How I can <em>help</em><br />your product.</>} />
          <p className="section-head__text d-only" data-reveal>
            From a Figma file to a live, animated website, I handle the full front-end journey with care for
            every pixel.
          </p>
        </header>

        <div className="services" data-reveal="stagger">
          {services.map((s, i) => (
            <article key={s.title} className={`service ${s.featured ? 'service--featured' : ''}`}>
              <span className="service__index">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="service__title">{s.title}</h3>
              <p className="service__text"><Swap d={s.text} m={s.short} /></p>
              <ul className="service__points d-only">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="process" data-reveal>
          <p className="process__label">My process</p>
          <div className="process__body">
            <span className="process__line" aria-hidden="true">
              <span className="process__mover" />
            </span>
            <ol className="process__steps">
              {processSteps.map((step, i) => (
                <li key={step} className="process__step">
                  <span className="process__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="process__name">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
