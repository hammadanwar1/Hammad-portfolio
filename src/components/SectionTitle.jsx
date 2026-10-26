// "(01) —— ABOUT ME" label + optional heading. `title` may contain JSX (e.g. <em> accents).
// The heading is split into lines that rise from a mask (see useReveal).
export default function SectionTitle({ index, label, title, className = '' }) {
  return (
    <div className={`section-title ${className}`}>
      <p className="section-label" data-reveal>
        <span className="section-label__index">({index})</span>
        <span className="section-label__bar" aria-hidden="true" />
        <span>{label}</span>
      </p>
      {title && (
        <h2 className="section-title__heading" data-split>
          {title}
        </h2>
      )}
    </div>
  )
}
