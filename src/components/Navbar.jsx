import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { navLinks, profile } from '../data/content.js'
import { scrollToHash, startScroll, stopScroll } from '../hooks/useSmoothScroll.js'

function Logo({ onClick }) {
  return (
    <a href="#home" className="logo" onClick={onClick} aria-label="Hammad — home">
      <span className="logo__mark">MH</span>
      <span className="logo__text">Hammad.</span>
    </a>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(navLinks[0].href)
  const headerRef = useRef(null)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)
  const tl = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the link of the section currently in the middle of the viewport.
  useEffect(() => {
    const sections = navLinks.map((l) => document.querySelector(l.href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Pause page scroll and allow Esc to close while the menu is open.
  useEffect(() => {
    if (!open) return
    stopScroll()
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      startScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Motion spec 01: the nav drops in on load.
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.navbar__inner', { y: -24, opacity: 0, duration: 0.8 })
      })
    },
    { scope: headerRef },
  )

  // Menu opens as a circle growing from the toggle (CSS clip-path driven by --r),
  // then the links rise from their masks.
  useGSAP(
    () => {
      tl.current = gsap
        .timeline({ paused: true })
        .set(menuRef.current, { autoAlpha: 1 })
        .fromTo(menuRef.current, { '--r': '0%' }, { '--r': '150%', duration: 0.9, ease: 'expo.inOut' })
        .from('.menu__label', { yPercent: 110, duration: 1, stagger: 0.06 }, 0.35)
        .from('.menu__num, .menu__footer > *', { y: 16, opacity: 0, duration: 0.8, stagger: 0.05 }, 0.5)

      gsap.matchMedia().add('(prefers-reduced-motion: reduce)', () => {
        tl.current.duration(0.2)
      })
    },
    { scope: menuRef },
  )

  useEffect(() => {
    if (!tl.current) return
    if (open) {
      const r = toggleRef.current.getBoundingClientRect()
      gsap.set(menuRef.current, { '--ox': `${r.left + r.width / 2}px`, '--oy': `${r.top + r.height / 2}px` })
      tl.current.play()
    } else {
      tl.current.reverse()
    }
  }, [open])

  // Resume scrolling before jumping: Lenis' start() would cancel an in-flight scrollTo.
  const go = (e, href) => {
    e.preventDefault()
    startScroll()
    scrollToHash(href)
    setOpen(false)
  }

  return (
    <>
      <header ref={headerRef} className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <Logo />

          <nav className="navbar__links" aria-label="Primary">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={active === l.href ? 'is-active' : undefined}
                aria-current={active === l.href ? 'true' : undefined}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="btn btn--primary btn--sm navbar__cta">
            Let’s talk ↗
          </a>

          <button
            ref={toggleRef}
            className="navbar__toggle"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(true)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div id="menu" ref={menuRef} className="menu" role="dialog" aria-modal="true" aria-label="Menu" inert={!open}>
        <span className="menu__glow" aria-hidden="true" />

        <div className="menu__head">
          <Logo onClick={(e) => go(e, '#home')} />
          <button className="menu__close" aria-label="Close menu" onClick={() => setOpen(false)}>
            ✕
          </button>
        </div>

        <nav className="menu__nav" aria-label="Mobile">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={`menu__link ${active === l.href ? 'is-active' : ''}`}
              onClick={(e) => go(e, l.href)}
            >
              <span className="menu__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="menu__mask">
                <span className="menu__label">{l.label}</span>
              </span>
            </a>
          ))}
        </nav>

        <div className="menu__footer">
          <p className="menu__kicker">Get in touch</p>
          <a href={`mailto:${profile.email}`} className="menu__email">{profile.email}</a>
          <a href="#contact" className="btn btn--primary menu__cta" onClick={(e) => go(e, '#contact')}>
            Let’s talk&nbsp; ↗
          </a>
        </div>
      </div>
    </>
  )
}
