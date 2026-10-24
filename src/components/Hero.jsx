import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { profile, socials } from '../data/content.js'

export default function Hero() {
  const scope = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ defaults: { ease: 'power3.out' }, delay: 0.3 })
          .from('.hero__eyebrow', { y: 20, opacity: 0, duration: 0.6 })
          .from('.hero__title .line > span', { yPercent: 110, duration: 0.9, stagger: 0.12 }, '-=0.3')
          .from('.hero__text, .hero__actions, .hero__socials', { y: 24, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.5')
          .from('.hero__visual', { scale: 0.85, opacity: 0, duration: 1 }, '<-0.4')

        gsap.to('.hero__blob', {
          y: -20,
          rotate: 8,
          duration: 4,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        })
      })
    },
    { scope },
  )

  const [first, ...rest] = profile.name.split(' ')

  return (
    <section id="home" ref={scope} className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__eyebrow">Hi, I’m</p>
          <h1 className="hero__title">
            <span className="line"><span>{first}</span></span>
            <span className="line"><span className="accent">{rest.join(' ')}</span></span>
            <span className="line"><span className="hero__role">{profile.role}</span></span>
          </h1>
          <p className="hero__text">{profile.tagline}</p>
          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">View my work</a>
            <a href={profile.resumeUrl} className="btn btn--ghost">Download CV</a>
          </div>
          <div className="hero__socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
            ))}
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__blob" />
          <div className="hero__avatar">
            {first[0]}
            {rest.join(' ')[0]}
          </div>
        </div>
      </div>
    </section>
  )
}
