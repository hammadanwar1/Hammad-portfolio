import useMarquee from '../hooks/useMarquee.js'
import { marqueeItems } from '../data/content.js'

function Band({ variant, direction }) {
  const track = useMarquee({ direction, velocity: true })
  // Two copies so the loop is seamless; the second copy is hidden from screen readers.
  const items = [...marqueeItems, ...marqueeItems]

  return (
    <div className={`band band--${variant}`} aria-hidden={variant === 'back' || undefined}>
      <div ref={track} className="band__track">
        {items.map((item, i) => (
          <span key={i} className="band__item" aria-hidden={i >= marqueeItems.length || undefined}>
            {item}
            <span className="band__sep" aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  return (
    <section className="marquee" aria-label="Technologies">
      <Band variant="back" direction={1} />
      <Band variant="front" direction={-1} />
    </section>
  )
}
