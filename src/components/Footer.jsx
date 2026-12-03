import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { navLinks, profile } from '../data/content.js'
import { scrollToHash } from '../hooks/useSmoothScroll.js'
import { Clock, Roll } from './ui.jsx'
import useFitText from '../hooks/useFitText.js'

const GIANT = 'HAMMAD'
const YEAR = new Date().getFullYear()

export default function Footer() {
  const scope = useRef(null)
  const giant = useFitText('.footer__giant-inner')

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.footer__char', {
          yPercent: 100,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: { trigger: '.footer__giant', start: 'top bottom', end: 'bottom bottom', scrub: 1 },
        })
      })
    },
    { scope },
  )

  return (
    <footer ref={scope} className="footer">
      <div className="container footer__top">
        <p className="footer__pitch">
          Got a design that needs to <em>move</em>? <br />I’m one message away.
        </p>
        <nav className="footer__nav" aria-label="Footer">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              <Roll>{l.label}</Roll>
            </a>
          ))}
        </nav>
        <button type="button" className="footer__top-btn" onClick={() => scrollToHash('#home')} data-magnetic>
          <span aria-hidden="true">↑</span>
          <span className="sr-only">Back to top</span>
        </button>
      </div>

      <div ref={giant} className="footer__giant" aria-hidden="true">
        <div className="footer__giant-inner">
          {[...GIANT].map((c, i) => (
            <span key={i} className="footer__char">
              {c}
            </span>
          ))}
        </div>
      </div>

      <div className="container footer__bottom">
        <span>
          © {YEAR} {profile.name}
        </span>
        <span>
          Islamabad · <Clock />
        </span>
        <span>Built with React &amp; GSAP</span>
      </div>
    </footer>
  )
}
