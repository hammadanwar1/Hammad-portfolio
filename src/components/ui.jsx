import { useEffect, useState } from 'react'
import { profile } from '../data/content.js'

// Text that rolls up to a copy of itself on hover of the closest link/button.
export function Roll({ children }) {
  return (
    <span className="roll">
      <span>{children}</span>
    </span>
  )
}

// "(01) ——— About me" eyebrow above each section title.
export function SectionLabel({ index, children }) {
  return (
    <p className="label" data-reveal>
      <span className="label__index">({index})</span>
      <span className="label__line" aria-hidden="true" />
      {children}
    </p>
  )
}

// Live clock in the owner's time zone.
export function Clock({ seconds = false }) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <time dateTime={now.toISOString()}>
      {now.toLocaleTimeString('en-GB', {
        timeZone: profile.timezone,
        hour: '2-digit',
        minute: '2-digit',
        ...(seconds && { second: '2-digit' }),
      })}
    </time>
  )
}
