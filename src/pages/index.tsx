import Page from '../components/layout/Page'
import Seo from '../components/layout/Seo'
import Hero from '../components/home/Hero'
import GameMarquee from '../components/home/GameMarquee'
import GameShowcase from '../components/home/GameShowcase'
import HowItWorks from '../components/home/HowItWorks'
import WhyVenues from '../components/home/WhyVenues'
import VenueTypes from '../components/home/VenueTypes'
import LicensingTeaser from '../components/home/LicensingTeaser'
import Faq from '../components/home/Faq'
import ClosingCTA from '../components/home/ClosingCTA'
import { SITE_DESCRIPTION, SITE_TITLE } from '../lib/seo'

export default function Home() {
  return (
    <Page>
      <Seo title={SITE_TITLE} description={SITE_DESCRIPTION} path="/" />
      <Hero />
      <GameMarquee />
      <GameShowcase />
      <HowItWorks />
      <WhyVenues />
      <VenueTypes />
      <LicensingTeaser />
      <Faq />
      <ClosingCTA />
    </Page>
  )
}
