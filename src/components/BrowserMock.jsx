// Stylised browser window used as a project preview. All sizes are in the design's
// 492 × 321 px grid, multiplied by the preview's `--u` unit so it scales with the card.
const bars = [24, 60, 38, 73, 51, 29, 65, 42, 78, 56]

export default function BrowserMock({ url, variant, accent }) {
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
    </div>
  )
}
