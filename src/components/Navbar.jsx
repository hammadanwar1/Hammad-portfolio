import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { navLinks, profile, socials } from '../data/content.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)
  const panelRef = useRef(null)
  const tl = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll and allow Esc to close while the offcanvas is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useGSAP(
    () => {
      gsap.from('.navbar__inner > *', {
        y: -30,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.08,
      })

      tl.current = gsap
        .timeline({ paused: true })
        .to('.offcanvas__backdrop', { autoAlpha: 1, duration: 0.3 })
        .to(panelRef.current, { xPercent: -100, duration: 0.5, ease: 'power3.out' }, 0)
        .from(
          '.offcanvas__link, .offcanvas__footer',
          { x: 40, opacity: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out' },
          0.2,
        )
    },
    { scope: headerRef },
  )

  useEffect(() => {
    if (!tl.current) return
    if (open) tl.current.play()
    else tl.current.reverse()
  }, [open])

  return (
    <header ref={headerRef} className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__logo">
          {profile.name.split(' ').pop()}
          <span>.</span>
        </a>

        <nav className="navbar__links" aria-label="Primary">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn--primary navbar__cta">
          Hire me
        </a>

        <button
          className="navbar__toggle"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="offcanvas"
          onClick={() => setOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className="offcanvas__backdrop" onClick={() => setOpen(false)} />
      <aside
        id="offcanvas"
        ref={panelRef}
        className="offcanvas"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="offcanvas__head">
          <a href="#home" className="navbar__logo" onClick={() => setOpen(false)}>
            {profile.name.split(' ').pop()}
            <span>.</span>
          </a>
          <button className="offcanvas__close" aria-label="Close menu" onClick={() => setOpen(false)}>
            ✕
          </button>
        </div>

        <nav className="offcanvas__nav" aria-label="Mobile">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="offcanvas__link" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="offcanvas__footer">
          <a href="#contact" className="btn btn--primary" onClick={() => setOpen(false)}>
            Hire me
          </a>
          <div className="offcanvas__socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </aside>
    </header>
  )
}
