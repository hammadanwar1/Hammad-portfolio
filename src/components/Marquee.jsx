import useMarquee from '../hooks/useMarquee.js'
import { marqueeItems, strengths } from '../data/content.js'

function Band({ items, direction, duration, velocity, variant }) {
  const track = useMarquee({ direction, duration, velocity })
  return (
    <div className={`marquee__band marquee__band--${variant}`}>
      <div className="marquee__skew">
        <div ref={track} className="marquee__track">
          {[0, 1].map((k) => (
            <ul key={k} className="marquee__group" aria-hidden={k === 1}>
              {items.map((t) => (
                <li key={t}>
                  {t}
                  <span className="marquee__star" aria-hidden="true">
                    ✦
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}

// Two crossing ribbons; the top one speeds up and skews with scroll velocity.
export default function Marquee() {
  return (
    <section className="marquee" aria-label="Technologies and strengths">
      <Band items={strengths.map((s) => s.label)} direction={1} duration={40} variant="dark" />
      <Band items={marqueeItems} direction={-1} duration={26} velocity variant="lime" />
    </section>
  )
}
