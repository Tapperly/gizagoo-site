import Link from 'next/link'
import Page from '../components/layout/Page'
import Seo from '../components/layout/Seo'
import Goo from '../components/brand/Goo'

export default function NotFound() {
  return (
    <Page>
      <Seo title="Page not found | Gizagoo" description="This page has wandered off. Head back to Gizagoo." path="/404/" noindex />
      <section className="goo-dots grid min-h-[70vh] place-items-center px-4 py-16 text-center sm:px-6">
        <div>
          <Goo className="mx-auto h-36 w-36 rotate-[-8deg] motion-safe:animate-bob" body="#FFC93C" />
          <p className="goo-display mt-6 text-[clamp(4rem,14vw,8rem)] text-goo-tangerine">404</p>
          <h1 className="goo-display text-3xl md:text-4xl">Oops. This page went gooey.</h1>
          <p className="mx-auto mt-3 max-w-md text-lg text-goo-plum">It&apos;s not here, but the games are.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/" className="goo-btn goo-btn-primary">
              Home
            </Link>
            <Link href="/games/" className="goo-btn goo-btn-light">
              See the games
            </Link>
          </div>
        </div>
      </section>
    </Page>
  )
}
