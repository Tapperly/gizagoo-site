import Link from 'next/link'
import Goo from '../brand/Goo'

export default function ClosingCTA({ title = 'Fancy a game?' }: { title?: string }) {
  return (
    <section className="px-4 py-20 sm:px-6 md:py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border-[3px] border-goo-grape bg-goo-tangerine px-6 py-14 text-center shadow-goo-lg md:px-12 md:py-20">
        <span aria-hidden="true" className="goo-dots absolute inset-0" />
        <Goo className="relative mx-auto h-24 w-24 motion-safe:animate-bob md:h-28 md:w-28" body="#FFC93C" />
        <h2 className="goo-display relative mt-6 text-[clamp(2.4rem,6vw,4.25rem)]">{title}</h2>
        <p className="relative mx-auto mt-4 max-w-xl text-lg font-semibold md:text-xl">
          Tell us about your venue and we&apos;ll help you set up a games night people actually come back for.
        </p>
        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/contact/" className="goo-btn goo-btn-yolk">
            Get a licence
          </Link>
          <Link href="/games/" className="goo-btn goo-btn-light">
            See the games
          </Link>
        </div>
      </div>
    </section>
  )
}
