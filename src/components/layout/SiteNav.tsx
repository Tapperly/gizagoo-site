import Link from 'next/link'
import { useRouter } from 'next/router'

const links = [
  { href: '/games/', label: 'Games' },
  { href: '/licensing/', label: 'Licensing' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/contact/', label: 'Contact' },
]

export default function SiteNav() {
  const { asPath } = useRouter()
  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-goo-grape bg-goo-cream/95 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="Gizagoo home" className="shrink-0 transition duration-200 ease-bounce hover:-rotate-2 hover:scale-105">
          <img src="/brand/gizagoo-lockup.svg" alt="Gizagoo" width={164} height={40} className="block h-9 w-auto md:h-10" />
        </Link>
        <ul className="hidden items-center gap-7 font-display text-[17px] font-semibold md:flex">
          {links.map((link) => {
            const active = link.href !== '/#faq' && asPath.startsWith(link.href)
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`underline-offset-[6px] decoration-[3px] decoration-goo-tangerine hover:underline ${active ? 'underline' : ''}`}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>
        <Link href="/contact/" className="goo-btn goo-btn-primary goo-btn-sm">
          Get a licence
        </Link>
      </nav>
      <ul
        aria-label="Sections"
        className="flex items-center justify-center gap-6 border-t-2 border-goo-grape/10 py-2 font-display text-[15px] font-semibold md:hidden"
      >
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </header>
  )
}
