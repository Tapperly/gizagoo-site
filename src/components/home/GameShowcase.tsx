import Link from 'next/link'
import { families } from '../../lib/games'
import { GameIcon } from '../brand/Icons'
import SectionHead from './SectionHead'
import { colourBg } from '../../lib/colours'

export default function GameShowcase() {
  return (
    <section id="games" className="scroll-mt-28 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead
          eyebrow="The games"
          title="One licence. A whole catalogue of nights out."
          intro="Quiz, draw, scramble, roll, plot and accuse. Every game is built for a group playing together in the same room, with the big screen doing the drama."
        />
        <div className="mt-12 grid gap-7 sm:grid-cols-2">
          {families.map((family, i) => (
            <article
              key={family.key}
              className={`goo-card flex flex-col p-6 transition duration-300 ease-bounce hover:-translate-y-1.5 md:p-8 ${i % 2 ? 'sm:rotate-[0.6deg]' : 'sm:-rotate-[0.6deg]'}`}
            >
              <div className="flex items-center gap-4">
                <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-[3px] border-goo-grape ${colourBg[family.colour]}`}>
                  <GameIcon name={family.games[0].icon} className="h-8 w-8" />
                </span>
                <h3 className="goo-display text-2xl md:text-3xl">{family.name}</h3>
              </div>
              <p className="mt-4 text-goo-plum">{family.blurb}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {family.games.map((game) => (
                  <li key={game.slug}>
                    <Link
                      href={`/games/#${game.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-goo-grape bg-goo-cream px-3 py-1 text-sm font-bold transition hover:bg-goo-yolk"
                    >
                      {game.title}
                      {game.status === 'Ready to play' && <span className="h-2 w-2 rounded-full bg-goo-mint" aria-label="ready to play" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-12">
          <Link href="/games/" className="goo-btn goo-btn-yolk">
            Meet all {families.reduce((n, f) => n + f.games.length, 0)} games
          </Link>
        </div>
      </div>
    </section>
  )
}
