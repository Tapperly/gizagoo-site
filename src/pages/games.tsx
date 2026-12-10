import Link from 'next/link'
import Page from '../components/layout/Page'
import Seo from '../components/layout/Seo'
import PageHero from '../components/layout/PageHero'
import ClosingCTA from '../components/home/ClosingCTA'
import { GameIcon } from '../components/brand/Icons'
import { allGames, families, type GameStatus } from '../lib/games'
import { colourBg } from '../lib/colours'

const statusStyle: Record<GameStatus, string> = {
  'Ready to play': 'bg-goo-mint',
  Prototype: 'bg-goo-yolk',
  'In development': 'bg-white',
}

export default function Games() {
  return (
    <Page>
      <Seo
        title="The games | Gizagoo"
        description={`Meet the Gizagoo catalogue: ${allGames.length} multiplayer games for venues, from live pub trivia to bingo, party games, strategy and a murder mystery.`}
        path="/games/"
      />
      <PageHero
        eyebrow="The catalogue"
        title={
          <>
            {allGames.length} games. One very <span className="text-goo-tangerine">noisy</span> room.
          </>
        }
        intro="Every game in the Gizagoo catalogue is built for groups playing together in the same space. One licence covers the lot, and new games join your licence as they launch."
      >
        <nav aria-label="Game families" className="mt-8 flex flex-wrap gap-3">
          {families.map((f) => (
            <a
              key={f.key}
              href={`#${f.key}`}
              className={`rounded-full border-[3px] border-goo-grape px-4 py-1.5 font-display font-semibold shadow-goo-sm transition hover:-translate-y-0.5 ${colourBg[f.colour]}`}
            >
              {f.name}
            </a>
          ))}
        </nav>
      </PageHero>

      {families.map((family) => (
        <section key={family.key} id={family.key} className="scroll-mt-28 border-b-[3px] border-goo-grape/10 py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="goo-h2">{family.name}</h2>
            <p className="mt-3 max-w-2xl text-lg text-goo-plum">{family.blurb}</p>
            <div className="mt-10 grid gap-7 md:grid-cols-2">
              {family.games.map((game) => (
                <article key={game.slug} id={game.slug} className="goo-card flex scroll-mt-28 flex-col p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl border-[3px] border-goo-grape ${colourBg[family.colour]}`}>
                      <GameIcon name={game.icon} className="h-9 w-9" />
                    </span>
                    <span className={`rounded-full border-2 border-goo-grape px-3 py-1 text-sm font-bold ${statusStyle[game.status]}`}>{game.status}</span>
                  </div>
                  <h3 className="goo-display mt-5 text-3xl">{game.title}</h3>
                  <p className="mt-1 font-display text-lg font-semibold text-goo-tangerine">{game.tagline}</p>
                  <p className="mt-3 text-goo-plum">{game.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Good for">
                    {game.goodFor.map((tag) => (
                      <li key={tag} className="rounded-full bg-goo-cream px-3 py-1 text-sm font-bold">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <p className="text-goo-plum">
          Statuses reflect where each game is today. Want a particular game for your venue?{' '}
          <Link href="/contact/" className="goo-link">
            Tell us
          </Link>
          .
        </p>
      </section>
      <ClosingCTA title="Pick your opener." />
    </Page>
  )
}
