import Link from 'next/link'
import { venueValues } from '../../lib/content'
import SectionHead from './SectionHead'

const board = [
  { team: 'The Quizzly Bears', score: 940 },
  { team: 'Table 4', score: 905 },
  { team: 'Sofa Kings', score: 720 },
  { team: 'Les Quizerables', score: 655 },
]

export default function WhyVenues() {
  const max = board[0].score
  return (
    <section id="why" className="scroll-mt-28 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionHead
            eyebrow="Why venues license Gizagoo"
            title="Give people a reason to come in, stay put and come back."
          />
          <ul className="mt-10 grid gap-5">
            {venueValues.map((v) => (
              <li key={v.title} className="goo-card p-5 shadow-goo md:p-6">
                <p className="font-display text-sm font-semibold uppercase tracking-[0.08em] text-goo-tangerine">{v.stat}</p>
                <h3 className="goo-display mt-1 text-2xl">{v.title}</h3>
                <p className="mt-1.5 text-goo-plum">{v.line}</p>
              </li>
            ))}
          </ul>
          <Link href="/licensing/" className="goo-btn goo-btn-primary mt-10">
            How licensing works
          </Link>
        </div>

        <figure className="mx-auto w-full max-w-[460px]" aria-label="Example in-venue leaderboard">
          <div className="goo-card overflow-hidden bg-goo-grape p-5 text-goo-cream md:p-7">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="goo-display text-xl md:text-2xl">Thursday games night</p>
                <p className="text-sm font-semibold text-goo-yolk">Now playing: Pub Trivia · Round 4</p>
              </div>
              <span className="rounded-full bg-goo-tangerine px-3 py-1 font-display text-sm font-semibold text-goo-grape">Live</span>
            </div>
            <ol className="mt-6 grid gap-2.5">
              {board.map((row, i) => (
                <li
                  key={row.team}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-display font-semibold ${
                    i === 0 ? 'bg-goo-yolk text-goo-grape' : 'bg-white/10'
                  }`}
                >
                  <span className="w-4">{i + 1}</span>
                  <span className="min-w-0 flex-1 truncate">{row.team}</span>
                  <span className={`hidden h-2.5 w-20 overflow-hidden rounded-full sm:block ${i === 0 ? 'bg-goo-grape/20' : 'bg-white/15'}`}>
                    <span className={`block h-full rounded-full ${i === 0 ? 'bg-goo-grape' : 'bg-goo-tangerine'}`} style={{ width: `${(row.score / max) * 100}%` }} />
                  </span>
                  <span className="w-12 text-right tabular-nums">{row.score}</span>
                </li>
              ))}
            </ol>
          </div>
          <figcaption className="mt-4 text-center text-sm text-goo-plum">Illustrative leaderboard. Team names your guests will absolutely come up with.</figcaption>
        </figure>
      </div>
    </section>
  )
}
