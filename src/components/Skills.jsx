import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import useReveal from '../hooks/useReveal.js'
import useMarquee from '../hooks/useMarquee.js'
import SectionTitle from './SectionTitle.jsx'
import Swap from './Swap.jsx'
import { skills, strengths } from '../data/content.js'

function Strengths() {
  const track = useMarquee({ duration: 35 })
  const items = [...strengths, ...strengths]

  return (
    <div className="pills" aria-label="Strengths">
      <div ref={track} className="pills__track">
        {items.map((s, i) => (
          <span
            key={i}
            className={`pill ${i % 3 === 0 ? 'pill--tint' : ''} ${s.short === null ? 'd-only' : ''}`}
            aria-hidden={i >= strengths.length || undefined}
          >
            <span className="pill__star" aria-hidden="true">✦</span>
            <Swap d={s.label} m={s.short} />
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const scope = useReveal()

  // Motion spec 06 — cards cascade in; on hover the card lifts and its icon tile tilts.
  useGSAP(
    (context, contextSafe) => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('.skill', { opacity: 0, y: 50, scale: 0.96 })
        ScrollTrigger.batch('.skill', {
          start: 'top 85%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 1,
              stagger: { each: 0.06, grid: 'auto', from: 'start' },
            }),
        })

        const cleanups = gsap.utils.toArray('.skill').map((card) => {
          const icon = card.querySelector('.skill__icon')
          const enter = contextSafe(() => {
            gsap.to(card, { y: -6, duration: 0.4, ease: 'power3.out' })
            gsap.to(icon, { rotate: -8, scale: 1.1, duration: 0.4, ease: 'power3.out' })
          })
          const leave = contextSafe(() => {
            gsap.to(card, { y: 0, duration: 0.4, ease: 'power3.out' })
            gsap.to(icon, { rotate: 0, scale: 1, duration: 0.4, ease: 'power3.out' })
          })
          card.addEventListener('mouseenter', enter)
          card.addEventListener('mouseleave', leave)
          return () => {
            card.removeEventListener('mouseenter', enter)
            card.removeEventListener('mouseleave', leave)
          }
        })
        return () => cleanups.forEach((fn) => fn())
      })
    },
    { scope },
  )

  return (
    <section id="skills" ref={scope} className="section">
      <span className="section-glow section-glow--left" aria-hidden="true" />
      <span className="big-number" aria-hidden="true">02</span>

      <div className="container">
        <header className="section-head">
          <SectionTitle
            index="02"
            label="Skills"
            title={<>My toolkit for<br /><em>building</em> the web.</>}
          />
          <p className="section-head__text" data-reveal>
            <Swap
              d="Technologies I use every day to ship responsive, accessible and animated interfaces, from design handoff to deployment."
              m="Technologies I use every day to ship responsive and animated interfaces."
            />
          </p>
        </header>

        <ul className="skills">
          {skills.map((s) => (
            <li
              key={s.name}
              className={`skill ${s.featured ? 'skill--featured' : ''}`}
              style={{ '--skill': s.color }}
            >
              <div className="skill__top">
                <span className="skill__icon" aria-hidden="true">{s.abbr}</span>
                <span className="skill__arrow" aria-hidden="true">↗</span>
              </div>
              <div>
                <h3 className="skill__name"><Swap d={s.name} m={s.short} /></h3>
                <p className="skill__type">{s.type}</p>
              </div>
            </li>
          ))}
        </ul>

        <Strengths />
      </div>
    </section>
  )
}
