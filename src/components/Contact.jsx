import useReveal from '../hooks/useReveal.js'
import SectionTitle from './SectionTitle.jsx'
import { profile } from '../data/content.js'

export default function Contact() {
  const scope = useReveal()

  const onSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" ref={scope} className="section section--alt">
      <div className="container contact">
        <SectionTitle eyebrow="Get in touch" title="Let’s work together" />
        <p className="contact__lead" data-reveal>
          Have a project in mind? Send a message or email me at{' '}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
        <form className="contact__form card" onSubmit={onSubmit} data-reveal>
          <div className="contact__row">
            <label>
              Name
              <input name="name" required placeholder="Your name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required placeholder="you@example.com" />
            </label>
          </div>
          <label>
            Message
            <textarea name="message" rows="5" required placeholder="Tell me about your project" />
          </label>
          <button type="submit" className="btn btn--primary">Send message</button>
        </form>
      </div>
    </section>
  )
}
