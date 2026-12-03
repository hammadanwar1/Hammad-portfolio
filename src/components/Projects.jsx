import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import useReveal from '../hooks/useReveal.js'
import { archiveProjects, featuredProjects, moreProjects } from '../data/content.js'
import { SectionLabel } from './ui.jsx'
import { pad } from '../lib/pad.js'

const projects = [...featuredProjects, ...moreProjects]
const tagLabel = (t) => (typeof t === 'string' ? t : t.label)
const href = (url) => `https://${url}`

export default function Projects() {
  const scope = useReveal()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Desktop: the section pins and the cards travel sideways as you scroll down.
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const track = scope.current.querySelector('.work__track')
        const counter = scope.current.querySelector('.work__current')
        const bar = scope.current.querySelector('.work__progress i')
        const distance = () => track.scrollWidth - window.innerWidth

        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.work__pin',
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const i = Math.min(projects.length, Math.floor(self.progress * projects.length) + 1)
              counter.textContent = pad(i)
              gsap.set(bar, { scaleX: self.progress })
            },
          },
        })

        gsap.utils.toArray('.pcard', scope.current).forEach((card) => {
          gsap.from(card, {
            rotateY: -18,
            scale: 0.9,
            transformPerspective: 1200,
            ease: 'none',
            scrollTrigger: { trigger: card, containerAnimation: slide, start: 'left right', end: 'left 55%', scrub: true },
          })
        })
      })

      // Mobile: cards simply rise in one by one.
      mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.pcard', scope.current).forEach((card) => {
          gsap.from(card, { y: 80, opacity: 0, scrollTrigger: { trigger: card, start: 'top 90%' } })
        })
      })
    },
    { scope },
  )

  return (
    <section id="work" ref={scope} className="work">
      <div className="work__pin">
        <div className="container work__head">
          <div>
            <SectionLabel index="03">Selected work</SectionLabel>
            <h2 className="title" data-split>
              Projects that <em>ship</em>
            </h2>
          </div>
          <p className="work__counter" aria-hidden="true">
            <span className="work__current">01</span>
            <span> / {pad(projects.length)}</span>
          </p>
        </div>

        <div className="work__track">
          {projects.map((p, i) => (
            <a
              key={p.title}
              className="pcard"
              href={href(p.url)}
              target="_blank"
              rel="noreferrer"
              data-cursor="Visit ↗"
              style={{ '--accent': p.accent, '--to': p.to }}
            >
              <div className="pcard__media">
                <div className="pcard__bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span>{p.url}</span>
                </div>
                <div className="pcard__shot">
                  <img src={p.image} alt={`${p.title} preview`} loading="lazy" />
                </div>
              </div>
              <div className="pcard__info">
                <span className="pcard__num">{pad(i + 1)}</span>
                <div>
                  <h3 className="pcard__title">{p.title}</h3>
                  <p className="pcard__summary">{p.summary}</p>
                </div>
                <span className="pcard__arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
              {p.tags && (
                <ul className="pcard__tags">
                  {p.tags.map((t) => (
                    <li key={tagLabel(t)}>{tagLabel(t)}</li>
                  ))}
                </ul>
              )}
            </a>
          ))}

          <div className="work__end">
            <p>
              <b>23+</b> live projects &amp; counting
            </p>
            <span aria-hidden="true">↓</span>
          </div>
        </div>

        <div className="container">
          <div className="work__progress" aria-hidden="true">
            <i />
          </div>
        </div>
      </div>

      <div className="container archive">
        <h3 className="archive__title" data-reveal>
          More live projects <span>({archiveProjects.length})</span>
        </h3>
        <ul className="archive__list" data-reveal="stagger">
          {archiveProjects.map((p, i) => (
            <li key={p.url}>
              <a className="archive__row" href={href(p.url)} target="_blank" rel="noreferrer" data-cursor="Open ↗">
                <span className="archive__num">{pad(i + 1)}</span>
                <span className="archive__name">{p.title}</span>
                <span className="archive__summary">{p.summary}</span>
                <span className="archive__url">{p.url}</span>
                <span className="archive__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
