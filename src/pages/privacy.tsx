import Link from 'next/link'
import Page from '../components/layout/Page'
import Seo from '../components/layout/Seo'
import PageHero from '../components/layout/PageHero'
import { CONTACT_EMAIL } from '../lib/seo'

export default function Privacy() {
  return (
    <Page>
      <Seo title="Privacy | Gizagoo" description="The Gizagoo privacy policy is coming soon." path="/privacy/" noindex />
      <PageHero eyebrow="Privacy" title="Privacy policy: coming soon." intro="We're putting the finishing touches on our privacy policy.">
        <div className="mt-8 max-w-2xl space-y-4 text-goo-plum">
          <p>
            In the meantime: this website doesn&apos;t use analytics, advertising trackers or cookies. If you have a question
            about your data, email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="goo-link text-goo-grape">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
          <p>
            <Link href="/" className="goo-link text-goo-grape">
              Back to the home page
            </Link>
          </p>
        </div>
      </PageHero>
    </Page>
  )
}
