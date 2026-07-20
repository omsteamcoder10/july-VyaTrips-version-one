import DestinationsHero from '@/components/destinations/DestinationsHero'
import DestinationsGrid from '@/components/destinations/DestinationsGrid'
import DestinationsFilter from '@/components/destinations/DestinationsFilter'
import DestinationsFeatured from '@/components/destinations/DestinationsFeatured'
import DestinationsRegions from '@/components/destinations/DestinationsRegions'
import DestinationsWhyVisit from '@/components/destinations/DestinationsWhyVisit'
import DestinationsTestimonials from '@/components/destinations/DestinationsTestimonials'
import DestinationsCTA from '@/components/destinations/DestinationsCTA'
import Navbar from '@/components/layout/Navbar'
import TopBar from '@/components/layout/TopBar'
import Footer from '@/components/layout/Footer'

export const metadata = {
  title: 'Destinations - VyaTrips Luxury Travel',
  description: 'Explore our top travel destinations around the world. From exotic beaches to majestic mountains, find your dream destination.',
}

export default function DestinationsPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <DestinationsHero />
        {/* <DestinationsFilter /> */}
        <DestinationsGrid />
        <DestinationsFeatured />
        <DestinationsRegions />
        <DestinationsWhyVisit />
        <DestinationsTestimonials />
        <DestinationsCTA />
      </main>
      <Footer />
    </>
  )
}