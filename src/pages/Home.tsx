import Hero from '../components/Hero'
import HomeDiscography from '../components/HomeDiscography'
import HomeVideo from '../components/HomeVideo'
import AboutPreview from '../components/AboutPreview'
import Newsletter from '../components/Newsletter'
import HomeConnect from '../components/HomeConnect'

export default function Home() {
  return (
    <main className="bg-charcoal">
      <Hero />
      <Newsletter placement="page" />
      <HomeDiscography />
      <HomeVideo />
      <AboutPreview />
      <HomeConnect />
    </main>
  )
}
