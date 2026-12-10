import Link from 'next/link'
import { CONTACT_EMAIL } from '../../lib/seo'

const links = [
  { href: '/games/', label: 'Games' },
  { href: '/licensing/', label: 'Licensing' },
  { href: '/contact/', label: 'Contact' },
  { href: '/privacy/', label: 'Privacy' },
]

export default function SiteFooter() {
  return (
    <footer className="goo-dots-light bg-goo-grape text-goo-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <img src="/brand/gizagoo-lockup-cream.svg" alt="Gizagoo" width={180} height={44} className="h-11 w-auto" />
          <p className="mt-4 max-w-sm text-goo-cream/80">
            Multiplayer games, licensed to venues. Your room plays together; we bring the games.
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-4 inline-block font-semibold underline decoration-goo-tangerine decoration-[3px] underline-offset-4">
            {CONTACT_EMAIL}
          </a>
        </div>
        <ul className="grid grid-cols-2 gap-3 self-start font-display text-lg font-semibold">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="decoration-goo-tangerine decoration-[3px] underline-offset-4 hover:underline">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-goo-cream/15">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-goo-cream/70 sm:px-6">&copy; 2026 Gizagoo. All rights reserved.</p>
      </div>
    </footer>
  )
}
