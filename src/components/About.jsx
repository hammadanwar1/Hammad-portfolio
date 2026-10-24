import useReveal from '../hooks/useReveal.js'
import SectionTitle from './SectionTitle.jsx'
import { about } from '../data/content.js'

export default function About() {
  const scope = useReveal()

  return (
    <section id="about" ref={scope} className="section">
      <div className="container">
        <SectionTitle eyebrow="About me" title="Who I am" />
        <div className="about__grid">
          <div className="about__text">
            {about.text.map((p) => (
              <p key={p} data-reveal>{p}</p>
            ))}
          </div>
          <div className="about__stats">
            {about.stats.map((s) => (
              <div key={s.label} className="card stat" data-reveal>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
