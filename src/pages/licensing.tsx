import Link from 'next/link'
import Page from '../components/layout/Page'
import Seo from '../components/layout/Seo'
import PageHero from '../components/layout/PageHero'
import HowItWorks from '../components/home/HowItWorks'
import VenueTypes from '../components/home/VenueTypes'
import ClosingCTA from '../components/home/ClosingCTA'
import { venueValues } from '../lib/content'

const included = [
  { title: 'The full catalogue', line: 'Every game we’ve released, ready to run in your venue.' },
  { title: 'New games as they land', line: 'When a game launches, it joins your licence.' },
  { title: 'Help getting started', line: 'We help you set up, choose your opening games and plan your first night.' },
  { title: 'Ongoing support', line: 'A real person to talk to when you have a question or want to try something new.' },
  { title: 'Play as often as you like', line: 'Weekly quiz, nightly games, or a big monthly event: your call.' },
  { title: 'Multi-site options', line: 'One plan across your pubs, hotels, ships or parks.' },
]

export default function Licensing() {
  return (
    <Page>
      <Seo
        title="Licensing | Gizagoo"
        description="How a Gizagoo licence works: the full multiplayer games catalogue for your venue, help getting set up, and plans for every size of venue."
        path="/licensing/"
      />
      <PageHero
        eyebrow="Licensing"
        title={
          <>
            Your venue, our games, <span className="text-goo-tangerine">their</span> night out.
          </>
        }
        intro="A Gizagoo licence gives your venue the right to run our multiplayer games for your guests. You bring the room; we bring the games, the updates and the help."
      >
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/contact/" className="goo-btn goo-btn-primary">
            Get a licence
          </Link>
          <Link href="/games/" className="goo-btn goo-btn-light">
            See the games
          </Link>
        </div>
      </PageHero>

      <HowItWorks id="how-a-licence-works" />

      <section id="included" className="scroll-mt-28 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="goo-eyebrow">What&apos;s included</p>
          <h2 className="goo-h2 max-w-3xl">Everything you need to run a great games night.</h2>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {included.map((item, i) => (
              <li key={item.title} className="goo-card p-6 shadow-goo">
                <span
                  aria-hidden="true"
                  className={`mb-4 block h-4 w-12 rounded-full ${['bg-goo-tangerine', 'bg-goo-yolk', 'bg-goo-mint', 'bg-goo-lilac', 'bg-goo-bubble', 'bg-goo-tangerine'][i]}`}
                />
                <h3 className="goo-display text-2xl">{item.title}</h3>
                <p className="mt-2 text-goo-plum">{item.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <VenueTypes id="venue-types" />

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="goo-eyebrow">Pricing</p>
            <h2 className="goo-h2">Plans for every size of venue.</h2>
            <p className="mt-4 text-lg text-goo-plum">
              We don&apos;t do one-size-fits-all. Your plan depends on the size of your venue, how many sites you run and
              how often you want to play. Tell us a bit about yours and we&apos;ll come back with options.
            </p>
            <Link href="/contact/" className="goo-btn goo-btn-primary mt-8">
              Talk to us
            </Link>
          </div>
          <ul className="grid gap-4">
            {venueValues.map((v) => (
              <li key={v.title} className="rounded-3xl border-[3px] border-goo-grape bg-white p-5">
                <p className="font-display text-sm font-semibold uppercase tracking-[0.08em] text-goo-tangerine">{v.stat}</p>
                <h3 className="goo-display mt-1 text-xl">{v.title}</h3>
                <p className="mt-1 text-goo-plum">{v.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCTA title="Ready when you are." />
    </Page>
  )
}
