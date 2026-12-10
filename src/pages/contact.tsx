import { useState, type FormEvent } from 'react'
import Page from '../components/layout/Page'
import Seo from '../components/layout/Seo'
import PageHero from '../components/layout/PageHero'
import Goo from '../components/brand/Goo'
import { CONTACT_EMAIL } from '../lib/seo'
import { venueTypes } from '../lib/content'

const labelClass = 'mb-1.5 block font-display text-lg font-semibold'

// v1: no backend. The form composes an email in the visitor's mail app (mailto:).
// Swap for a form service later; keep the same field names.
function buildMailto(data: FormData) {
  const get = (key: string) => String(data.get(key) ?? '').trim()
  const venue = get('venue')
  const subject = `Licence enquiry${venue ? `: ${venue}` : ''}`
  const body = [
    `Name: ${get('name')}`,
    `Email: ${get('email')}`,
    `Venue: ${venue || '-'}`,
    `Venue type: ${get('venueType') || '-'}`,
    `Number of sites: ${get('sites') || '-'}`,
    '',
    get('message'),
  ].join('\n')
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export default function Contact() {
  const [opened, setOpened] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    window.location.href = buildMailto(new FormData(e.currentTarget))
    setOpened(true)
  }

  return (
    <Page>
      <Seo
        title="Get a licence | Gizagoo"
        description="Tell us about your pub, bar, hotel, club, ship or leisure venue and we'll find the right Gizagoo games licence for you."
        path="/contact/"
      />
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s get your room <span className="text-goo-tangerine">playing.</span>
          </>
        }
        intro="Tell us about your venue and how you'd like to play. We'll come back with the right plan."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={handleSubmit} className="goo-card grid gap-6 p-6 md:p-8" aria-describedby="form-note">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>
                Your name
              </label>
              <input id="name" name="name" type="text" required autoComplete="name" className="goo-field" />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>
                Email
              </label>
              <input id="email" name="email" type="email" required autoComplete="email" className="goo-field" />
            </div>
          </div>
          <div>
            <label htmlFor="venue" className={labelClass}>
              Venue or company
            </label>
            <input id="venue" name="venue" type="text" autoComplete="organization" className="goo-field" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="venueType" className={labelClass}>
                Venue type
              </label>
              <select id="venueType" name="venueType" className="goo-field" defaultValue="">
                <option value="">Choose one</option>
                {venueTypes.map((v) => (
                  <option key={v.key} value={v.title}>
                    {v.title}
                  </option>
                ))}
                <option value="Something else">Something else</option>
              </select>
            </div>
            <div>
              <label htmlFor="sites" className={labelClass}>
                Number of sites
              </label>
              <select id="sites" name="sites" className="goo-field" defaultValue="">
                <option value="">Choose one</option>
                <option>1</option>
                <option>2–5</option>
                <option>6–20</option>
                <option>20+</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="message" className={labelClass}>
              Tell us about your venue
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="goo-field resize-y"
              placeholder="How big is the room? When would you like to run games? Any games you've got your eye on?"
            />
          </div>
          <div>
            <button type="submit" className="goo-btn goo-btn-primary w-full sm:w-auto">
              Send enquiry
            </button>
            <p id="form-note" className="mt-3 text-sm text-goo-plum">
              This opens your email app with your enquiry ready to send to {CONTACT_EMAIL}.
            </p>
            {opened && (
              <p role="status" className="mt-4 rounded-2xl border-[3px] border-goo-grape bg-goo-yolk p-4 font-semibold">
                Your email app should have opened with your message. If it didn&apos;t, email us at{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            )}
          </div>
        </form>

        <aside className="grid content-start gap-6">
          <div className="goo-card bg-goo-mint p-6 shadow-goo">
            <h2 className="goo-display text-2xl">Prefer email?</h2>
            <p className="mt-2">Write to us directly and we&apos;ll get back to you.</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="goo-link mt-3 inline-block break-all text-lg">
              {CONTACT_EMAIL}
            </a>
          </div>
          <div className="goo-card p-6 shadow-goo">
            <h2 className="goo-display text-2xl">What happens next</h2>
            <ol className="mt-3 grid list-decimal gap-2 pl-5 text-goo-plum">
              <li>We read your enquiry and reply.</li>
              <li>A quick chat about your venue and how you want to play.</li>
              <li>We suggest a plan and help you get set up.</li>
            </ol>
          </div>
          <Goo className="mx-auto h-28 w-28 motion-safe:animate-bob" body="#B9A4FF" />
        </aside>
      </section>
    </Page>
  )
}
