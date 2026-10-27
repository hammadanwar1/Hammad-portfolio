import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Swap from './Swap.jsx'
import { heroChips, heroStats, profile } from '../data/content.js'

// Syntax-highlighted snippets shown in the hero code card (desktop / mobile).
function CodeSnippet() {
  return (
    <>
      <pre className="code-card__code d-only">
        <code>
          <span className="tok-obj">gsap</span>
          <span className="tok-fn">.timeline</span>({'{'} defaults: {'{'} ease: <span className="tok-str">"expo.out"</span> {'}'} {'}'}){'\n'}
          {'  '}<span className="tok-fn">.from</span>(<span className="tok-str">".headline .line"</span>, {'{'}{'\n'}
          {'    '}yPercent: 110,{'\n'}
          {'    '}duration: 1.2,{'\n'}
          {'    '}stagger: 0.12{'\n'}
          {'  '}{'}'}){'\n'}
          {'  '}<span className="tok-fn">.from</span>(<span className="tok-str">".code-card"</span>, {'{'}{'\n'}
          {'    '}y: 60, rotate: -6, opacity: 0{'\n'}
          {'  '}{'}'}, <span className="tok-str">"-=0.8"</span>);
        </code>
      </pre>
      <pre className="code-card__code m-only">
        <code>
          <span className="tok-obj">gsap</span>
          <span className="tok-fn tok-fn--light">.from</span>(<span className="tok-str">".line"</span>, {'{'}{'\n'}
          {'  '}yPercent: 110,{'\n'}
          {'  '}stagger: 0.12,{'\n'}
          {'  '}ease: <span className="tok-str">"expo.out"</span>{'\n'}
          {'}'});
        </code>
      </pre>
    </>
  )
}

export default function Hero() {
  const scope = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        // Motion spec 01 — page load intro.
        gsap
          .timeline({ delay: 0.15 })
          .from('.status-chip', { y: 24, opacity: 0 }, 0.25)
          .from('.hero__headline .line > span', { yPercent: 110, stagger: 0.12 }, 0.4)
          .from('.hero__text, .hero__actions', { y: 30, opacity: 0, stagger: 0.15 }, 1)
          .from('.code-card', { y: 80, rotate: -8, scale: 0.9, opacity: 0, duration: 1.4 }, 0.9)
          .from('.chip', { scale: 0.6, opacity: 0, ease: 'back.out(2)', stagger: 0.15 }, 1.4)
          .from('.hero__bottom', { y: 30, opacity: 0 }, 1.2)

        // Motion spec 02 — idle loops: chips bob, glow orbs breathe.
        gsap.to('.chip', {
          y: -14,
          duration: 1.6,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          stagger: { each: 0.4, from: 'random' },
        })
        gsap.to('.hero__glow', { scale: 1.18, duration: 2.5, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      })

      // …and the visual shifts with the mouse for depth (pointer devices only).
      gsap.matchMedia().add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
        const onMove = (e) => {
          const x = (e.clientX / window.innerWidth - 0.5) * 30
          gsap.to('.hero__visual', { x, y: x * 0.4, duration: 1, ease: 'power3.out' })
        }
        window.addEventListener('mousemove', onMove)
        return () => window.removeEventListener('mousemove', onMove)
      })
    },
    { scope },
  )

  return (
    <section id="home" ref={scope} className="hero">
      <div className="hero__grid-lines" aria-hidden="true" />
      <span className="hero__glow hero__glow--violet" aria-hidden="true" />
      <span className="hero__glow hero__glow--gold" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="status-chip">
            <span className="live-dot" aria-hidden="true" />
            <Swap d="Available for freelance & full-time roles" m="Available for work" />
          </p>

          <h1 className="hero__headline headline">
            <span className="line"><span>Crafting</span></span>
            <span className="line"><span><em>interfaces</em> that</span></span>
            <span className="line"><span>feel alive<b className="accent">.</b></span></span>
          </h1>

          <p className="hero__text">
            I’m {profile.name}, a {profile.role} with 2 years of experience turning Figma designs into
            fast, pixel-perfect and animated web experiences
            <Swap d=" with React, Next.js & GSAP." m="." />
          </p>

          <div className="hero__actions">
            <a href="#work" className="btn btn--primary btn--lg">View my work&nbsp; →</a>
            <a href={profile.resumeUrl} className="btn btn--ghost btn--lg" download>Download CV&nbsp; ↓</a>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="code-card">
            <div className="code-card__header">
              <span className="dot dot--red" />
              <span className="dot dot--yellow" />
              <span className="dot dot--green" />
              <span className="code-card__file">hero.animation.js</span>
            </div>
            <CodeSnippet />
          </div>

          {heroChips.map((c) => (
            <span key={c.label} className={`chip ${c.className}`}>
              <span className={`chip__icon chip__icon--${c.tone}`}>✦</span>
              <Swap d={c.label} m={c.short} />
            </span>
          ))}
        </div>

        <div className="hero__bottom">
          <dl className="hero__stats">
            {heroStats.map((s, i) => (
              <div key={s.label} className="hero__stat-wrap">
                {i > 0 && <span className="hero__divider" aria-hidden="true" />}
                <div className="hero__stat">
                  <dt><Swap d={s.label} m={s.short} /></dt>
                  <dd>{s.value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <a href="#about" className="scroll-cue">
            <span className="scroll-cue__mouse" aria-hidden="true">
              <span className="scroll-cue__wheel" />
            </span>
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  )
}
