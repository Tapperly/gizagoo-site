import Link from 'next/link'
import Goo from '../brand/Goo'
import { GameIcon } from '../brand/Icons'

const floaters = [
  { icon: 'dice', cls: 'left-[2%] top-[8%] bg-goo-yolk', r: '-12deg', delay: '0s' },
  { icon: 'trivia', cls: 'right-[0%] top-[4%] bg-goo-mint', r: '10deg', delay: '-1.4s' },
  { icon: 'sketch', cls: 'left-[0%] bottom-[14%] bg-goo-lilac', r: '8deg', delay: '-2.6s' },
  { icon: 'bingo', cls: 'right-[4%] bottom-[8%] bg-goo-bubble', r: '-8deg', delay: '-3.3s' },
] as const

export default function Hero() {
  return (
    <section className="goo-dots relative overflow-hidden border-b-[3px] border-goo-grape">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 md:pb-24 md:pt-20 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="goo-eyebrow">
            <span className="h-2.5 w-2.5 rounded-full bg-goo-tangerine" aria-hidden="true" /> Games licensing for venues
          </p>
          <h1 className="goo-display text-[clamp(2.6rem,7.2vw,5rem)]">
            Games that get the{' '}
            <span className="relative inline-block">
              <span className="relative z-10">whole room</span>
              <span aria-hidden="true" className="absolute inset-x-[-4px] bottom-[0.08em] z-0 h-[0.38em] -rotate-1 rounded-full bg-goo-yolk" />
            </span>{' '}
            playing.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-goo-plum md:text-xl">
            Gizagoo licenses a catalogue of multiplayer group games to pubs, bars, hotels, clubs, cruise ships and
            leisure venues. Guests play together on the big screen and their phones. You get a busier, louder room
            that people come back to.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact/" className="goo-btn goo-btn-primary">
              Get a licence
            </Link>
            <Link href="/games/" className="goo-btn goo-btn-light">
              See the games
            </Link>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[440px]">
          <div aria-hidden="true" className="absolute inset-[10%] rounded-full bg-goo-tangerine/15" />
          {floaters.map((f) => (
            <span
              key={f.icon}
              aria-hidden="true"
              className={`absolute grid h-16 w-16 place-items-center rounded-2xl border-[3px] border-goo-grape text-goo-grape shadow-goo-sm motion-safe:animate-float sm:h-20 sm:w-20 ${f.cls}`}
              style={{ ['--r' as string]: f.r, transform: `rotate(${f.r})`, animationDelay: f.delay }}
            >
              <GameIcon name={f.icon} className="h-9 w-9 sm:h-11 sm:w-11" />
            </span>
          ))}
          <div className="absolute inset-[16%] origin-bottom motion-safe:animate-bob">
            <Goo animated className="h-full w-full" />
          </div>
          <div className="absolute bottom-[3%] left-1/2 -translate-x-1/2 rotate-[-3deg] whitespace-nowrap rounded-full border-[3px] border-goo-grape bg-white px-4 py-1.5 font-display text-sm font-semibold shadow-goo-sm">
            Table 4 just took the lead
          </div>
        </div>
      </div>
    </section>
  )
}
