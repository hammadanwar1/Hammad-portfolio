import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import useReveal from '../hooks/useReveal.js'
import SectionTitle from './SectionTitle.jsx'
import Swap from './Swap.jsx'
import { education, experience, timeline } from '../data/content.js'

export default function Journey() {
  const scope = useReveal()

  // The gradient progress line fills as the timeline scrolls through the viewport.
  useGSAP(
    () => {
      // Horizontal on desktop, vertical once the timeline stacks (≤768px).
      gsap.matchMedia().add(
        { wide: '(min-width: 769px)', motion: '(prefers-reduced-motion: no-preference)' },
        ({ conditions }) => {
          if (!conditions.motion) return
          gsap.from('.timeline__progress', {
            [conditions.wide ? 'scaleX' : 'scaleY']: 0,
            ease: 'none',
            scrollTrigger: { trigger: '.timeline', start: 'top 80%', end: 'bottom 45%', scrub: true },
          })
        },
      )
    },
    { scope },
  )

  return (
    <section id="experience" ref={scope} className="section">
      <span className="section-glow section-glow--left" aria-hidden="true" />
      <span className="big-number" aria-hidden="true">04</span>

      <div className="container">
        <SectionTitle index="04" label="Journey" title={<>Experience &amp;<br /><em>education</em>.</>} />

        <div className="timeline">
          <span className="timeline__track" aria-hidden="true" />
          <span className="timeline__progress" aria-hidden="true" />
          <ol className="timeline__list" data-reveal="stagger">
            {timeline.map((t) => (
              <li key={t.year} className={`timeline__item ${t.current ? 'is-current' : ''}`}>
                <span className="timeline__year">{t.year}</span>
                <span className="timeline__node" aria-hidden="true" />
                <span className="timeline__caption">{t.caption}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="journey">
          <article className="xp-card" data-reveal>
            <header className="xp-card__top">
              <div className="xp-card__company">
                <span className="xp-card__logo" aria-hidden="true">Q</span>
                <div>
                  <h3 className="xp-card__role">{experience.role}</h3>
                  <p className="xp-card__where">{experience.company}</p>
                </div>
              </div>
              <span className="xp-card__badge">
                <span className="badge__dot" aria-hidden="true" />
                {experience.period}
              </span>
            </header>

            <ul className="xp-card__points">
              {experience.highlights.map((h) => (
                <li key={h.text}>
                  <span><Swap d={h.text} m={h.short} /></span>
                </li>
              ))}
            </ul>

            <ul className="tags d-only">
              {experience.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>

          <div className="journey__edu" data-reveal="stagger">
            {education.map((e) => (
              <article key={e.title} className={`edu-card ${e.highlight ? 'edu-card--highlight' : ''}`}>
                <div className="edu-card__top">
                  <span className="edu-card__icon" aria-hidden="true">🎓</span>
                  <span className="edu-card__period">{e.period}</span>
                </div>
                <h3 className="edu-card__title">{e.title}</h3>
                <p className="edu-card__school">{e.school}</p>
                <p className="edu-card__text d-only">{e.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
