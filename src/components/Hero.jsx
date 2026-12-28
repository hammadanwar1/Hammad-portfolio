import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import photo from '../assets/hammad.webp'
import { heroChips, heroStats, profile } from '../data/content.js'
import { scrambleTo } from '../lib/scramble.js'
import { Roll } from './ui.jsx'

const ROLES = ['React interfaces', 'Next.js apps', 'GSAP motion', 'Web3 frontends', 'pixel-perfect UI']

const chars = (word) =>
  [...word].map((c, i) => (
    <span key={i} className="char">
      {c}
    </span>
  ))

export default function Hero({ ready }) {
  const scope = useRef(null)
  const intro = useRef(null)
  const role = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        // Intro, held until the preloader has wiped away.
        intro.current = gsap
          .timeline({ paused: true })
          .from('.portrait', { clipPath: 'inset(100% 0% 0% 0% round 32px)', duration: 1.6, ease: 'expo.inOut' }, 0)
          .from('.portrait img', { scale: 1.5, duration: 2.2 }, 0)
          .from('.hero__title .char', { yPercent: 115, rotate: 10, stagger: 0.035, duration: 1.4 }, 0.15)
          .from('.hero__star', { scale: 0, rotate: -180, duration: 1.4 }, 0.6)
          .from('.hero__status, .hero__role, .hero__text, .hero__actions > *', { y: 40, opacity: 0, stagger: 0.08 }, 0.55)
          .from('.hero__seal', { scale: 0, rotate: -120, duration: 1.4 }, 0.9)
          .from('.hero__badge', { scale: 0, opacity: 0, ease: 'back.out(2)', stagger: 0.12, duration: 0.9 }, 1)
          .from('.hero__card', { y: 40, opacity: 0 }, 1.1)
          .from('.hero__bottom > *', { y: 30, opacity: 0, stagger: 0.1 }, 1.1)
          .from('[data-count]', { textContent: 0, snap: { textContent: 1 }, duration: 2, ease: 'power2.out', stagger: 0.15 }, 1.1)

        gsap.to('.hero__badge', {
          y: -14,
          duration: 1.8,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          stagger: { each: 0.5, from: 'random' },
        })
      })

      // Scroll away: the two name rows slide apart, the portrait drifts and tilts.
      // Desktop only: stacked on smaller screens, the stats would fade before being reached.
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference) and (min-width: 1101px)', () => {
        gsap
          .timeline({ scrollTrigger: { trigger: scope.current, start: 'top top', end: 'bottom top', scrub: true } })
          .to('.hero__row--1', { xPercent: -12 }, 0)
          .to('.hero__row--2', { xPercent: 10 }, 0)
          .to('.hero__visual', { yPercent: 14, rotate: 3 }, 0)
          .to('.hero__bottom', { opacity: 0, y: -40 }, 0)
      })
    },
    { scope },
  )

  useEffect(() => {
    if (!ready) return
    intro.current?.play()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let i = 0
    let cancel
    const id = setInterval(() => {
      i = (i + 1) % ROLES.length
      cancel?.()
      cancel = scrambleTo(role.current, ROLES[i])
    }, 2800)
    return () => {
      clearInterval(id)
      cancel?.()
    }
  }, [ready])

  return (
    <section id="home" ref={scope} className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__status">
            <span className="pulse" aria-hidden="true" />
            Available for freelance &amp; full-time roles
          </p>

          <h1 className="hero__title" aria-label={profile.name}>
            <span className="hero__row hero__row--1" aria-hidden="true">
              <span className="hero__mask">{chars('Muhammad')}</span>
            </span>
            <span className="hero__row hero__row--2" aria-hidden="true">
              <span className="hero__mask">{chars('Hammad')}</span>
              <span className="hero__star">✦</span>
            </span>
          </h1>

          <p className="hero__role">
            {profile.role} building
            <span ref={role} className="hero__scramble">
              {ROLES[0]}
            </span>
          </p>

          <p className="hero__text">
            2+ years turning Figma designs into fast, pixel-perfect and animated web experiences with React,
            Next.js &amp; GSAP.
          </p>

          <div className="hero__actions">
            <a href="#work" className="btn btn--accent btn--lg" data-magnetic>
              <Roll>View my work</Roll>
              <span className="btn__arrow" aria-hidden="true">→</span>
            </a>
            <a href={profile.resumeUrl} className="btn btn--ghost btn--lg" download data-magnetic>
              <Roll>Download CV</Roll>
              <span className="btn__arrow" aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="portrait" data-tilt="14" data-cursor="Hi 👋">
            <img src={photo} alt={`Portrait of ${profile.name}`} fetchPriority="high" />
            <span className="portrait__shade" aria-hidden="true" />
            <span className="portrait__shine" aria-hidden="true" />
            <p className="portrait__tag">
              <span className="pulse" aria-hidden="true" />
              {profile.location}
            </p>
          </div>

          <div className="hero__seal" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <defs>
                <path id="seal-path" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
              </defs>
              <text>
                <textPath href="#seal-path" textLength="470">
                  FRONT-END • UI DEVELOPER • REACT • GSAP •
                </textPath>
              </text>
            </svg>
            <span>✦</span>
          </div>

          {heroChips.map((c, i) => (
            <span key={c.label} className={`hero__badge hero__badge--${i + 1}`} aria-hidden="true">
              <i className={`tone--${c.tone}`}>✦</i>
              {c.label}
            </span>
          ))}

          <div className="hero__card" aria-hidden="true">
            <small>Currently at</small>
            <b>Quecko Inc</b>
            <span>Oct 2024 — Present</span>
          </div>
        </div>
      </div>

      <div className="container hero__bottom">
        <dl className="hero__stats">
          {heroStats.map((s) => (
            <div key={s.label} className="hero__stat">
              <dd>
                <span data-count>{parseInt(s.value, 10)}</span>
                <b>{s.value.replace(/\d+/, '')}</b>
              </dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>

        <a href="#about" className="scroll-cue">
          <span className="scroll-cue__line" aria-hidden="true" />
          Scroll to explore
        </a>
      </div>
    </section>
  )
}
