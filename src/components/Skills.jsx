import useReveal from '../hooks/useReveal.js'
import SectionTitle from './SectionTitle.jsx'
import { skills } from '../data/content.js'

export default function Skills() {
  const scope = useReveal()

  return (
    <section id="skills" ref={scope} className="section section--alt">
      <div className="container">
        <SectionTitle eyebrow="What I use" title="Skills & tools" />
        <ul className="skills">
          {skills.map((s) => (
            <li key={s} className="skills__item" data-reveal>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
