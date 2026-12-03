import useReveal from '../hooks/useReveal.js'
import { profile, strengths } from '../data/content.js'
import { Clock, Roll, SectionLabel } from './ui.jsx'

export default function About() {
  const scope = useReveal()

  return (
    <section id="about" ref={scope} className="section about">
      <div className="container">
        <SectionLabel index="01">About me</SectionLabel>

        <p className="about__statement" data-words>
          I’m a front-end developer who turns Figma files into fast, pixel-perfect and <em>animated</em> web
          experiences. Two years at Quecko Inc shipping React &amp; Next.js apps, dashboards and Web3 frontends —
          with motion that makes products feel <em>premium</em>.
        </p>

        <div className="bento" data-reveal="stagger">
          <article className="bento__card bento__card--exp spot">
            <span className="bento__kicker">Experience</span>
            <p className="bento__big">
              2<span>+</span>
            </p>
            <p className="bento__text">Years building production UIs as a Front-End UI Developer at Quecko Inc.</p>
            <span className="bento__orb" aria-hidden="true" />
          </article>

          <article className="bento__card spot">
            <span className="bento__kicker">Shipped</span>
            <p className="bento__big">
              23<span>+</span>
            </p>
            <p className="bento__text">Live projects — landing pages, dashboards &amp; dApps.</p>
          </article>

          <article className="bento__card bento__card--place spot">
            <span className="bento__kicker">Based in</span>
            <p className="bento__title">{profile.location}</p>
            <p className="bento__clock">
              <Clock seconds /> <small>PKT</small>
            </p>
            <span className="bento__globe" aria-hidden="true" />
          </article>

          <article className="bento__card bento__card--status spot">
            <span className="bento__kicker">Status</span>
            <p className="bento__title">
              <span className="pulse" aria-hidden="true" /> Open to opportunities
            </p>
            <a href={profile.resumeUrl} className="btn btn--ghost btn--sm" download data-magnetic>
              <Roll>Grab my CV</Roll>
              <span className="btn__arrow" aria-hidden="true">↓</span>
            </a>
          </article>

          <article className="bento__card spot">
            <span className="bento__kicker">Education</span>
            <p className="bento__title">ADP — Web Design &amp; Development</p>
            <p className="bento__text">Hamdard University, Islamabad · 2021 — 2023</p>
          </article>

          <article className="bento__card bento__card--strengths spot">
            <span className="bento__kicker">What I bring</span>
            <ul className="bento__pills">
              {strengths.map((s) => (
                <li key={s.label}>{s.label}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
