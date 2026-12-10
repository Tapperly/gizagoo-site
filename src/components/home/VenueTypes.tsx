import { venueTypes } from '../../lib/content'
import { VenueIcon } from '../brand/Icons'

const tints = ['bg-goo-tangerine', 'bg-goo-yolk', 'bg-goo-mint', 'bg-goo-lilac', 'bg-goo-bubble', 'bg-goo-tangerine']

export default function VenueTypes({ id = 'venues' }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-28 goo-dots-light bg-goo-grape py-20 text-goo-cream md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="goo-eyebrow text-goo-grape">Built for</p>
        <h2 className="goo-h2 max-w-3xl">Anywhere people gather and could be having more fun.</h2>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {venueTypes.map((v, i) => (
            <li key={v.key} className="flex gap-4 rounded-blob border-[3px] border-goo-cream/25 bg-white/5 p-5">
              <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-[3px] border-goo-grape text-goo-grape ${tints[i]}`}>
                <VenueIcon name={v.emoji} className="h-8 w-8" />
              </span>
              <div>
                <h3 className="goo-display text-2xl">{v.title}</h3>
                <p className="mt-1 text-goo-cream/80">{v.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

