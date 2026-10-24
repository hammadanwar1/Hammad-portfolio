import useReveal from '../hooks/useReveal.js'
import SectionTitle from './SectionTitle.jsx'
import { projects } from '../data/content.js'

export default function Projects() {
  const scope = useReveal()

  return (
    <section id="projects" ref={scope} className="section">
      <div className="container">
        <SectionTitle eyebrow="Selected work" title="Projects" />
        <div className="projects">
          {projects.map((p, i) => (
            <article key={p.title} className="card project" data-reveal>
              <div className="project__thumb">{String(i + 1).padStart(2, '0')}</div>
              <div className="project__body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="project__tags">
                  {p.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <a href={p.link} className="project__link">View project →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
