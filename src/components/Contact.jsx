import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import useReveal from '../hooks/useReveal.js'
import SectionTitle from './SectionTitle.jsx'
import Seal from './Seal.jsx'
import { profile, socials } from '../data/content.js'

export default function Contact() {
  const scope = useReveal()
  const mailto = `mailto:${profile.email}`

  // Motion spec 09 — headline scales up, email underline draws in, glow follows the mouse.
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.contact__headline', {
          scale: 0.85,
          opacity: 0,
          duration: 1.4,
          scrollTrigger: { trigger: '.contact', start: 'top 70%' },
        })
        gsap.from('.contact__underline', {
          scaleX: 0,
          transformOrigin: 'left',
          duration: 1.2,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: '.contact__email', start: 'top 85%' },
        })
      })

      gsap.matchMedia().add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
        const glow = scope.current.querySelector('.contact__glow')
        const xTo = gsap.quickTo(glow, 'x', { duration: 1.2, ease: 'power3' })
        const yTo = gsap.quickTo(glow, 'y', { duration: 1.2, ease: 'power3' })
        const onMove = (e) => {
          const r = scope.current.getBoundingClientRect()
          xTo((e.clientX - r.left - r.width / 2) * 0.5)
          yTo((e.clientY - r.top - r.height / 2) * 0.5)
        }
        const section = scope.current
        section.addEventListener('mousemove', onMove)
        return () => section.removeEventListener('mousemove', onMove)
      })
    },
    { scope },
  )

  return (
    <section id="contact" ref={scope} className="contact">
      <span className="contact__glow" aria-hidden="true" />

      <Seal variant="contact" as="a" href={mailto} className="contact__seal" aria-label="Let’s talk — email me">
        LET’S
        <br />
        TALK<span className="d-only"> ↗</span>
      </Seal>

      <div className="container contact__inner">
        <SectionTitle index="06" label="Contact" />

        <h2 className="contact__headline headline">
          Let’s build <br className="m-only" />
          something
          <br />
          <em>great</em> together.
        </h2>

        <p className="contact__lead" data-reveal>
          Have a project, a role or an idea? <br className="m-only" />
          My inbox is always open.
        </p>

        <a href={mailto} className="contact__email" data-reveal>
          {profile.email}
          <span className="contact__underline" aria-hidden="true" />
        </a>

        <div className="contact__buttons" data-reveal>
          <a href={mailto} className="btn btn--primary btn--lg">Send a message&nbsp; ↗</a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="btn btn--ghost btn--lg">{profile.phone}</a>
        </div>

        <ul className="contact__socials" data-reveal="stagger">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="social">
                {s.label}&nbsp; ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
