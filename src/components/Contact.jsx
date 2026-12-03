import { useEffect, useState } from 'react'
import useReveal from '../hooks/useReveal.js'
import { profile, socials } from '../data/content.js'
import { Roll, SectionLabel } from './ui.jsx'

export default function Contact() {
  const scope = useReveal()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 2200)
    return () => clearTimeout(id)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" ref={scope} className="section contact">
      <div className="container">
        <SectionLabel index="06">Contact</SectionLabel>

        <h2 className="contact__title" data-split>
          Let’s build something <em>alive</em> together.
        </h2>

        <div className="contact__grid">
          <div className="contact__main" data-reveal="stagger">
            <button type="button" className="contact__email" onClick={copy} data-cursor={copied ? 'Copied!' : 'Copy'}>
              <span className="contact__email-text">{profile.email}</span>
              <span className={`contact__copy ${copied ? 'is-copied' : ''}`} aria-live="polite">
                {copied ? 'Copied to clipboard ✓' : 'Click to copy'}
              </span>
            </button>

            <dl className="contact__info">
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt>Reply time</dt>
                <dd>Within 24 hours</dd>
              </div>
            </dl>

            <ul className="contact__socials">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="btn btn--ghost" data-magnetic>
                    <Roll>{s.label}</Roll>
                    <span className="btn__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a href={`mailto:${profile.email}`} className="orbit-cta" data-magnetic="0.5" data-cursor="Email me" data-reveal>
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="cta-path" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
              </defs>
              <text>
                <textPath href="#cta-path" textLength="495">
                  SAY HELLO • START A PROJECT • SAY HELLO • START A PROJECT •
                </textPath>
              </text>
            </svg>
            <span className="orbit-cta__core">↗</span>
            <span className="sr-only">Email {profile.name}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
