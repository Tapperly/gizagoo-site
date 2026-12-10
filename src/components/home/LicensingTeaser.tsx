import Link from 'next/link'

const plans = [
  { name: 'Single venue', line: 'One pub, bar or club. Play weekly, nightly or whenever the room needs it.', tint: 'bg-goo-yolk' },
  { name: 'Groups & chains', line: 'One licence across your sites, with the same games night in every one.', tint: 'bg-goo-mint' },
  { name: 'Ships & resorts', line: 'Big, busy, always-on spaces with a fresh crowd every week.', tint: 'bg-goo-lilac' },
]

export default function LicensingTeaser() {
  return (
    <section id="licensing" className="scroll-mt-28 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="goo-card relative overflow-hidden p-6 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <p className="goo-eyebrow">Licensing</p>
              <h2 className="goo-h2">Plans for every size of venue.</h2>
              <p className="mt-4 text-lg text-goo-plum">
                From one corner pub to a fleet of ships. Pricing depends on your venue and how you want to play,
                so the fastest way to a number is a quick chat.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact/" className="goo-btn goo-btn-primary">
                  Talk to us
                </Link>
                <Link href="/licensing/" className="goo-btn goo-btn-light">
                  What&apos;s included
                </Link>
              </div>
            </div>
            <ul className="grid gap-4">
              {plans.map((p, i) => (
                <li
                  key={p.name}
                  className={`flex items-start gap-4 rounded-3xl border-[3px] border-goo-grape p-5 ${p.tint} ${i === 1 ? 'lg:translate-x-6' : ''}`}
                >
                  <span className="goo-display grid h-10 w-10 shrink-0 place-items-center rounded-full border-[3px] border-goo-grape bg-white text-lg">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="goo-display text-xl md:text-2xl">{p.name}</h3>
                    <p className="mt-1 text-goo-grape/80">{p.line}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
