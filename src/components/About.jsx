import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import useReveal from '../hooks/useReveal.js'
import SectionTitle from './SectionTitle.jsx'
import Seal from './Seal.jsx'
import Swap from './Swap.jsx'
import { aboutInfo, profile } from '../data/content.js'

export default function About() {
  const scope = useReveal()

  // Motion spec 05 — statement words light up on scroll; the photo wipes up into view.
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const split = SplitText.create('.about__statement', { type: 'words' })
        gsap.fromTo(
          split.words,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: 'none',
            scrollTrigger: { trigger: '.about__statement', start: 'top 75%', end: 'bottom 40%', scrub: true },
          },
        )

        gsap.from('.about__photo', {
          clipPath: 'inset(100% 0 0 0)',
          scale: 1.2,
          duration: 1.4,
          scrollTrigger: { trigger: '.about__photo', start: 'top 80%' },
        })
      })
    },
    { scope },
  )

  return (
    <section id="about" ref={scope} className="section">
      <span className="section-glow section-glow--right" aria-hidden="true" />
      <span className="big-number" aria-hidden="true">01</span>

      <div className="container">
        <SectionTitle index="01" label="About me" />

        <div className="about__row">
          <figure className="about__photo">
            {/* TODO: replace with <img src="…" alt="Muhammad Hammad" /> (520 × 640). */}
            <span className="about__photo-note">
              Your photo here
              <br />
              <Swap d="(520 × 640)" m="(342 × 400)" />
            </span>
            <span className="about__monogram" aria-hidden="true">MH</span>
            <span className="badge about__location">
              <span className="badge__dot" />
              <Swap d={`Based in ${profile.location}`} m={profile.location} />
            </span>
            <span className="badge about__open">
              <span className="badge__dot badge__dot--pulse" />
              Open to new roles
            </span>
          </figure>

          <Seal variant="about" className="about__seal">
            2+
            <br />
            YEARS
          </Seal>

          <div className="about__content">
            <p className="about__statement">
              I turn ideas and Figma files into interfaces that are pixel-perfect, responsive and genuinely{' '}
              <em>delightful</em> to use.
            </p>

            <p className="about__text" data-reveal>
              For the past 2 years at Quecko Inc, I’ve been building React.js and Next.js landing pages,
              dashboards, admin panels and Web3 frontends
              <Swap
                d=". My focus is UI development: clean component architecture, responsive layouts and smooth GSAP animations that make products feel premium."
                m=", with smooth GSAP animations that make products feel premium."
              />
            </p>

            <dl className="about__info" data-reveal="stagger">
              {aboutInfo.map((item) => (
                <div key={item.label} className="info-card">
                  <dt>{item.label}</dt>
                  <dd><Swap d={item.value} m={item.short} /></dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
