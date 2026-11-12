import { useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import useReveal from '../hooks/useReveal.js'
import SectionTitle from './SectionTitle.jsx'
import BrowserMock from './BrowserMock.jsx'
import Swap from './Swap.jsx'
import { archiveProjects, featuredProjects, moreProjects } from '../data/content.js'

const total = featuredProjects.length + moreProjects.length + archiveProjects.length

function ProjectCard({ project, index, featured }) {
  const href = `https://${project.url}`

  return (
    <article
      className={`project ${featured ? 'project--featured' : ''}`}
      style={{ '--from': project.from ?? project.accent, '--to': project.to }}
    >
      <a href={href} target="_blank" rel="noreferrer" className="project__preview" tabIndex={-1} aria-hidden="true">
        <span className="project__glow" />
        <BrowserMock url={project.url} variant={project.mock} accent={project.accent} image={project.image} />
      </a>

      <div className="project__info">
        <div className="project__text">
          <h3 className="project__title">
            {featured && <span className="project__index">{String(index + 1).padStart(2, '0')}</span>}
            {project.title}
          </h3>
          <p className="project__summary">
            <Swap d={project.summary} m={project.summaryShort} />
          </p>
          {project.tags && (
            <ul className="tags">
              {project.tags.map((t) => {
                const tag = typeof t === 'string' ? { label: t } : t
                return (
                  <li key={tag.label}>
                    <Swap d={tag.label} m={tag.short} />
                  </li>
                )
              })}
            </ul>
          )}
        </div>
        <a href={href} target="_blank" rel="noreferrer" className="project__arrow" aria-label={`Open ${project.title}`}>
          ↗
        </a>
      </div>
    </article>
  )
}

function ViewAll({ className = '' }) {
  return (
    <a href="#all-projects" className={`btn btn--ghost btn--md ${className}`}>
      View all {total} projects&nbsp; ↓
    </a>
  )
}

export default function Projects() {
  const scope = useReveal()
  const [slide, setSlide] = useState(0)

  // Mobile carousel: the dot follows the card nearest the left edge.
  const onCarouselScroll = (e) => {
    const el = e.currentTarget
    const card = el.firstElementChild
    if (!card) return
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || 0)
    setSlide(Math.round(el.scrollLeft / step))
  }

  // Motion spec 07 — previews drift on scroll; on hover the mock zooms and the arrow spins.
  useGSAP(
    (context, contextSafe) => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.mock').forEach((mock) =>
          gsap.fromTo(
            mock,
            { yPercent: 8 },
            { yPercent: -6, ease: 'none', scrollTrigger: { trigger: mock, scrub: true } },
          ),
        )

        const cleanups = gsap.utils.toArray('.project').map((card) => {
          const mock = card.querySelector('.mock')
          const arrow = card.querySelector('.project__arrow')
          const enter = contextSafe(() => {
            gsap.to(mock, { scale: 1.04, duration: 0.6, ease: 'power3.out' })
            gsap.to(arrow, { rotate: 45, scale: 1.1, duration: 0.4, ease: 'power3.out' })
          })
          const leave = contextSafe(() => {
            gsap.to(mock, { scale: 1, duration: 0.6, ease: 'power3.out' })
            gsap.to(arrow, { rotate: 0, scale: 1, duration: 0.4, ease: 'power3.out' })
          })
          card.addEventListener('mouseenter', enter)
          card.addEventListener('mouseleave', leave)
          return () => {
            card.removeEventListener('mouseenter', enter)
            card.removeEventListener('mouseleave', leave)
          }
        })
        return () => cleanups.forEach((fn) => fn())
      })
    },
    { scope },
  )

  return (
    <section id="work" ref={scope} className="section">
      <span className="section-glow section-glow--right" aria-hidden="true" />
      <span className="big-number" aria-hidden="true">03</span>

      <div className="container">
        <header className="section-head">
          <SectionTitle
            index="03"
            label="Projects"
            title={<>Selected work that<br /><em>ships</em> &amp; performs.</>}
          />
          <div className="d-only" data-reveal>
            <ViewAll />
          </div>
        </header>

        <div className="projects projects--featured" data-reveal="stagger">
          {featuredProjects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} featured />
          ))}
        </div>

        <div className="more-head m-only">
          <h3>More projects</h3>
          <span>Swipe&nbsp; →</span>
        </div>

        <div className="projects projects--more" data-reveal="stagger" onScroll={onCarouselScroll}>
          {moreProjects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>

        <div className="carousel-dots m-only" aria-hidden="true">
          {moreProjects.map((p, i) => (
            <span key={p.title} className={i === slide ? 'is-active' : undefined} />
          ))}
        </div>

        <ViewAll className="m-only projects__view-all" />

        <div id="all-projects" className="archive">
          <div className="archive__head" data-reveal>
            <h3>All projects</h3>
            <span>{total} live links</span>
          </div>
          <ul className="archive__list" data-reveal="stagger">
            {archiveProjects.map((p, i) => (
              <li key={p.url}>
                <a href={`https://${p.url}`} target="_blank" rel="noreferrer" className="archive__item">
                  <span className="archive__num">
                    {String(featuredProjects.length + moreProjects.length + i + 1).padStart(2, '0')}
                  </span>
                  <span className="archive__text">
                    <span className="archive__title">{p.title}</span>
                    <span className="archive__summary">{p.summary}</span>
                  </span>
                  <span className="archive__arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
