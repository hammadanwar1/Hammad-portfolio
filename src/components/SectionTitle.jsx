export default function SectionTitle({ eyebrow, title }) {
  return (
    <div className="section-title" data-reveal>
      <p className="section-title__eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  )
}
