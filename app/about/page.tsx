import AboutHero from '@/components/about/AboutHero'
import AboutStory from '@/components/about/AboutStory'
import AboutMission from '@/components/about/AboutMission'
import AboutTeam from '@/components/about/AboutTeam'
import AboutValues from '@/components/about/AboutValues'
import AboutStats from '@/components/about/AboutStats'
import AboutTestimonials from '@/components/about/AboutTestimonials'
import AboutCTA from '@/components/about/AboutCTA'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata = {
  title: 'About VyaTrips - Luxury Travel Company',
  description: 'Learn about VyaTrips, a premium travel company dedicated to creating unforgettable journeys. Discover our story, mission, and values.',
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutHero />
        <AboutStory />
        <AboutMission />
        <AboutValues />
        {/* <AboutStats /> */}
        {/* <AboutTeam /> */}
        {/* <AboutTestimonials /> */}
        <AboutCTA />
      </main>
      <Footer />
    </>
  )
}