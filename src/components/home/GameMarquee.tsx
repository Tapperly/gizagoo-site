import { allGames } from '../../lib/games'

export default function GameMarquee() {
  const names = allGames.map((g) => g.title)
  return (
    <div className="overflow-hidden border-b-[3px] border-goo-grape bg-goo-tangerine py-4" aria-label="Games in the catalogue">
      <ul className="flex w-max motion-safe:animate-marquee">
        {[...names, ...names].map((name, i) => (
          <li
            key={`${name}-${i}`}
            aria-hidden={i >= names.length ? true : undefined}
            className="flex items-center gap-6 pr-6 font-display text-xl font-bold text-goo-grape md:text-2xl"
          >
            {name}
            <span className="h-3 w-3 rounded-full bg-goo-grape" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  )
}
