import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import useReveal from '../hooks/useReveal.js'
import { skills } from '../data/content.js'
import { SectionLabel } from './ui.jsx'
import { pad } from '../lib/pad.js'

export default function Skills() {
  const scope = useReveal()

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.skill', {
          y: 90,
          rotateX: -60,
          opacity: 0,
          transformPerspective: 900,
          duration: 1.2,
          stagger: { each: 0.05, from: 'start' },
          scrollTrigger: { trigger: '.skills__grid', start: 'top 82%' },
        })
      })
    },
    { scope },
  )

  return (
    <section id="skills" ref={scope} className="section skills">
      <div className="container">
        <div className="section__head">
          <div>
            <SectionLabel index="02">Tech stack</SectionLabel>
            <h2 className="title" data-split>
              Tools I <em>craft</em> with
            </h2>
          </div>
          <p className="section__intro" data-reveal>
            A modern front-end toolkit for building interfaces that are fast, accessible and a little bit magical.
          </p>
        </div>

        <ul className="skills__grid">
          {skills.map((s, i) => (
            <li
              key={s.name}
              className={`skill spot ${s.featured ? 'skill--featured' : ''}`}
              style={{ '--c': s.color }}
              data-tilt="12"
            >
              <span className="skill__abbr">{s.abbr}</span>
              <span className="skill__num">{pad(i + 1)}</span>
              <span className="skill__name">{s.name}</span>
              <span className="skill__type">{s.type}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
