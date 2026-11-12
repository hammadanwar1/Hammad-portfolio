import { useState } from 'react'

// Stylised browser window used as a project preview. All sizes are in the design's
// 492 × 321 px grid, multiplied by the preview's `--u` unit so it scales with the card.
// A live screenshot of the site is layered over the illustrated skeleton; the skeleton
// stays visible while the screenshot loads and remains as a fallback if it fails.
const bars = [24, 60, 38, 73, 51, 29, 65, 42, 78, 56]

const screenshotUrl = (url) => `https://image.thum.io/get/width/1000/crop/760/https://${url}`

export default function BrowserMock({ url, variant, accent, image }) {
  const [status, setStatus] = useState('loading')
  const src = image ?? screenshotUrl(url)

  // Local screenshot: the window sizes itself to the image so it is shown in full.
  if (image) {
    return (
      <div className="mock mock--image" style={{ '--accent': accent }} aria-hidden="true">
        <div className="mock__bar">
          <span className="dot dot--red" />
          <span className="dot dot--yellow" />
          <span className="dot dot--green" />
          <span className="mock__url">{url}</span>
        </div>
        <img className="mock__img" src={image} alt="" loading="lazy" decoding="async" />
      </div>
    )
  }

  return (
    <div className={`mock mock--${variant}`} style={{ '--accent': accent }} aria-hidden="true">
      <div className="mock__bar">
        <span className="dot dot--red" />
        <span className="dot dot--yellow" />
        <span className="dot dot--green" />
        <span className="mock__url">{url}</span>
      </div>

      {variant === 'dashboard' ? (
        <>
          <div className="mock__sidebar">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className={i === 0 ? 'is-accent' : undefined} />
            ))}
          </div>
          <div className="mock__stats">
            {[0, 1, 2].map((i) => (
              <span key={i} className="mock__stat">
                <span className={i === 1 ? 'is-accent' : undefined} />
              </span>
            ))}
          </div>
          <div className="mock__chart">
            {bars.map((h, i) => (
              <span key={i} className={i === 6 ? 'is-accent' : undefined} style={{ '--h': h }} />
            ))}
          </div>
        </>
      ) : (
        <>
          <span className="mock__h1" />
          <span className="mock__h1 mock__h1--accent" />
          <span className="mock__line" />
          <span className="mock__line mock__line--short" />
          <span className="mock__cta" />
          <span className="mock__art" />
          <div className="mock__cards">
            <span />
            <span />
            <span />
          </div>
        </>
      )}

      {status !== 'error' && (
        <img
          className={`mock__shot ${status === 'loaded' ? 'is-loaded' : ''}`}
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
      )}
    </div>
  )
}
