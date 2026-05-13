import InlineBackLink from '../components/InlineBackLink'
import PageHeroSplit from '../components/PageHeroSplit'
import FeaturedMusic from '../components/FeaturedMusic'
import { HERO_IMAGE_MUSIC } from '../constants/media'

export default function Music() {
  return (
    <main className="min-h-screen bg-charcoal">
      <header className="border-b border-gold/10 bg-charcoal px-6 pt-28 pb-4 sm:px-10 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-7xl">
          <InlineBackLink />
        </div>
      </header>

      <PageHeroSplit
        eyebrow="Discography"
        title={
          <>
            The <span className="text-gold">Collection</span>
          </>
        }
        subtitle="Listen to every release in full — ancestry, melody, and message in each track."
        imageSrc={HERO_IMAGE_MUSIC}
        imageAlt="Iyana — discography"
        gradientStrength="strong"
      />

      <FeaturedMusic hideHeader />
    </main>
  )
}
