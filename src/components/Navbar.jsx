import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { navLinks, profile, socials } from '../data/content.js'
import { scrollToHash, startScroll, stopScroll } from '../hooks/useSmoothScroll.js'
import { Roll } from './ui.jsx'
import { pad } from '../lib/pad.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const bar = useRef(null)
  const menu = useRef(null)
  const menuTl = useRef(null)

  useGSAP(
    () => {
      gsap.to('.nav__progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      })

      // Slide away while scrolling down, come back on the way up.
      ScrollTrigger.create({
        start: 120,
        end: 'max',
        onUpdate: (self) => bar.current.classList.toggle('is-hidden', self.direction === 1),
        onLeaveBack: () => bar.current.classList.remove('is-hidden'),
      })
      ScrollTrigger.create({
        start: 40,
        end: 'max',
        toggleClass: { targets: bar.current, className: 'is-scrolled' },
      })

      // Highlight the section in view. Refreshed last so pinned sections are measured first.
      navLinks.forEach((l) =>
        ScrollTrigger.create({
          trigger: l.href,
          start: 'top center',
          end: 'bottom center',
          refreshPriority: -1,
          onToggle: (s) => s.isActive && setActive(l.href),
        }),
      )
    },
    { scope: bar },
  )

  useGSAP(
    () => {
      menuTl.current = gsap
        .timeline({ paused: true })
        .set(menu.current, { visibility: 'visible' })
        .fromTo(
          menu.current,
          { clipPath: 'circle(0% at calc(100% - 44px) 44px)' },
          { clipPath: 'circle(150% at calc(100% - 44px) 44px)', duration: 1, ease: 'expo.inOut' },
        )
        .fromTo('.menu__link-inner', { yPercent: 110 }, { yPercent: 0, stagger: 0.06, duration: 0.9 }, 0.45)
        .fromTo('.menu__foot > *', { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.6 }, 0.7)
    },
    { scope: menu },
  )

  useEffect(() => {
    // Nothing to close on first render (and the preloader still owns the scroll lock).
    if (!menuTl.current || (!open && menuTl.current.progress() === 0)) return
    if (open) {
      menuTl.current.timeScale(1).play()
      stopScroll()
    } else {
      menuTl.current.timeScale(1.6).reverse()
      startScroll()
    }
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    startScroll()
    scrollToHash(href)
  }

  return (
    <>
      <header ref={bar} className={`nav ${open ? 'is-open' : ''}`}>
        <div className="nav__inner">
          <a href="#home" className="nav__logo" data-magnetic="0.2" aria-label="Back to top">
            <span className="nav__mark">MH</span>
            <span className="nav__name">
              Hammad<b>.</b>
            </span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className={active === l.href ? 'is-active' : ''}>
                <Roll>{l.label}</Roll>
              </a>
            ))}
          </nav>

          <a href="#contact" className="btn btn--accent btn--sm nav__cta" data-magnetic>
            <Roll>Let’s talk</Roll>
            <span className="btn__arrow" aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            className="nav__burger"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
        <div className="nav__progress" aria-hidden="true" />
      </header>

      <div ref={menu} id="menu" className="menu" aria-hidden={!open} data-lenis-prevent>
        <nav className="menu__links" aria-label="Mobile">
          {navLinks.map((l, i) => (
            <a key={l.href} href={l.href} className="menu__link" onClick={(e) => go(e, l.href)} tabIndex={open ? 0 : -1}>
              <span className="menu__link-inner">
                <small>{pad(i + 1)}</small>
                {l.label}
              </span>
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1}>
            {profile.email}
          </a>
          <div className="menu__socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
