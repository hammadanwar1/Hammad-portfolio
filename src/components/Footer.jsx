import { useEffect, useState } from 'react'
import useMarquee from '../hooks/useMarquee.js'
import Swap from './Swap.jsx'
import { navLinks, profile } from '../data/content.js'

const year = new Date().getFullYear()

const footerSocials = [
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
  { label: 'WhatsApp', href: profile.whatsapp },
  { label: 'Behance', href: profile.behance },
]

const formatTime = (timeZone) =>
  new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' }).format(new Date())

function useLocalTime(timeZone) {
  const [time, setTime] = useState(() => formatTime(timeZone))

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(timeZone)), 30_000)
    return () => clearInterval(id)
  }, [timeZone])

  return time
}

function CtaMarquee() {
  const track = useMarquee({ duration: 28 })
  const items = Array.from({ length: 6 })

  return (
    <a href={`mailto:${profile.email}`} className="cta-marquee" aria-label="Let’s work together — email me">
      <span ref={track} className="cta-marquee__track" aria-hidden="true">
        {items.map((_, i) => (
          <span key={i} className={`cta-marquee__item ${i % 2 ? 'is-gold' : ''}`}>
            Let’s work together
            <span className="cta-marquee__star">✦</span>
          </span>
        ))}
      </span>
    </a>
  )
}

export default function Footer() {
  const time = useLocalTime(profile.timezone)

  return (
    <footer className="footer">
      <CtaMarquee />

      <div className="footer__big">
        <div className="container footer__cols">
          <div className="footer__tagline">
            <p className="footer__title">
              Let’s make the web
              <br />
              feel <em>alive</em>.
            </p>
            <a href={`mailto:${profile.email}`} className="btn btn--primary btn--sm footer__mail d-only">
              {profile.email}&nbsp; ↗
            </a>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <p className="footer__heading">Navigation</p>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className={l.href === '#experience' ? 'd-only' : undefined}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="footer__col">
            <p className="footer__heading">Socials</p>
            {footerSocials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
            ))}
          </div>

          <div className="footer__col d-only">
            <p className="footer__heading">Contact</p>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
            <span>{profile.location}</span>
            <a href={profile.resumeUrl}>Download CV ↓</a>
          </div>
        </div>

        <div className="container">
          <p className="footer__wordmark" aria-hidden="true">HAMMAD.</p>
        </div>
      </div>

      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <p>
            <Swap
              d={`© ${year} ${profile.name}. Designed & built with React, Next.js & GSAP.`}
              m={`© ${year} ${profile.name}`}
            />
          </p>
          <p className="footer__time d-only">Islamabad, PK · Local time {time}</p>
          <p className="footer__built m-only">Built with React, Next.js &amp; GSAP</p>
          <a href="#home" className="footer__top">Back to top&nbsp; ↑</a>
        </div>
      </div>
    </footer>
  )
}
