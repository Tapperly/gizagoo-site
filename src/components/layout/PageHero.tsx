import type { ReactNode } from 'react'

export default function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro: ReactNode; children?: ReactNode }) {
  return (
    <header className="goo-dots border-b-[3px] border-goo-grape">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <p className="goo-eyebrow">{eyebrow}</p>
        <h1 className="goo-display max-w-4xl text-[clamp(2.6rem,7vw,4.75rem)]">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-goo-plum md:text-xl">{intro}</p>
        {children}
      </div>
    </header>
  )
}
