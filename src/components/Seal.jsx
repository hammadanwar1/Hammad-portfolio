import aboutStar from '../assets/seal-about.svg'
import contactStar from '../assets/seal-contact.svg'

// Gold star badges exported from Figma: About "2+ years" (16 points, with its drop
// shadow baked into a 240px canvas) and Contact "Let's talk" (24 points, no shadow).
const stars = { about: aboutStar, contact: contactStar }

export default function Seal({ variant, children, className = '', as: Tag = 'div', ...props }) {
  return (
    <Tag className={`seal seal--${variant} ${className}`} {...props}>
      <img className="seal__star" src={stars[variant]} alt="" aria-hidden="true" />
      {/* Dashed ring; dash pattern per variant is set in CSS. */}
      <svg className="seal__ring" aria-hidden="true">
        <circle cx="50%" cy="50%" r="49%" />
      </svg>
      <span className="seal__text">{children}</span>
    </Tag>
  )
}
