import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import useReveal from '../hooks/useReveal.js'
import { education, experience, timeline } from '../data/content.js'
import { SectionLabel } from './ui.jsx'

export default function Journey() {
  const scope = useReveal()

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        // The timeline rail fills as you scroll; each stop lights up when the fill reaches it.
        gsap.fromTo(
          '.timeline__fill',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.timeline', start: 'top 65%', end: 'bottom 65%', scrub: true },
          },
        )
      })
      gsap.utils.toArray('.timeline__item', scope.current).forEach((item) => {
        ScrollTrigger.create({ trigger: item, start: 'top 65%', toggleClass: 'is-on' })
      })
    },
    { scope },
  )

  return (
    <section id="experience" ref={scope} className="section journey">
      <div className="container journey__grid">
        <div className="journey__aside">
          <SectionLabel index="04">Experience</SectionLabel>
          <h2 className="title" data-split>
            Where I’ve <em>been</em>
          </h2>
          <div className="timeline">
            <span className="timeline__rail" aria-hidden="true">
              <span className="timeline__fill" />
            </span>
            <ol>
              {timeline.map((t) => (
                <li key={t.year} className={`timeline__item ${t.current ? 'timeline__item--now' : ''}`}>
                  <span className="timeline__dot" aria-hidden="true" />
                  <span className="timeline__year">{t.year}</span>
                  <span className="timeline__caption">{t.caption}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="journey__main">
          <article className="xp spot" data-reveal>
            <header className="xp__head">
              <div>
                <p className="xp__period">{experience.period}</p>
                <h3 className="xp__role">{experience.role}</h3>
                <p className="xp__company">{experience.company}</p>
              </div>
              <span className="xp__badge">
                <span className="pulse" aria-hidden="true" /> Current
              </span>
            </header>
            <ul className="xp__list">
              {experience.highlights.map((h) => (
                <li key={h.text}>{h.text}</li>
              ))}
            </ul>
            <ul className="xp__stack">
              {experience.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </article>

          <div className="edu" data-reveal="stagger">
            {education.map((e) => (
              <article key={e.title} className={`edu__card spot ${e.highlight ? 'edu__card--hl' : ''}`} data-tilt="6">
                <p className="edu__period">{e.period}</p>
                <h3 className="edu__title">{e.title}</h3>
                <p className="edu__school">{e.school}</p>
                <p className="edu__text">{e.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
