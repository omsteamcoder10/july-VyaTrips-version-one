import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

import HeroSection from '@/components/sections/HeroSection'
import TravelSearch from '@/components/sections/TravelSearch'
import StatsSection from '@/components/sections/StatsSection'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import PopularDestinations from '@/components/sections/PopularDestinations'
import DomesticTours from '@/components/sections/DomesticTours'
import CorporateTravel from '@/components/sections/CorporateTravel'
import Testimonials from '@/components/sections/Testimonials'
import BookingBanner from '@/components/sections/BookingBanner'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TravelSearch />
        <StatsSection />
        <WhyChooseUs />
        <PopularDestinations />
        <DomesticTours />
        <CorporateTravel />
        <Testimonials />
        <BookingBanner />
      </main>
      <Footer />
    </>
  )
}