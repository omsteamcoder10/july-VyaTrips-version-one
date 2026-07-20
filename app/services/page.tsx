import ServicesHero from '@/components/services/ServicesHero'
import ServicesGrid from '@/components/services/ServicesGrid'
import ServicesCategories from '@/components/services/ServicesCategories'
import ServicesProcess from '@/components/services/ServicesProcess'
import ServicesWhyChoose from '@/components/services/ServicesWhyChoose'
import ServicesTestimonials from '@/components/services/ServicesTestimonials'
import ServicesCTA from '@/components/services/ServicesCTA'
import Navbar from '@/components/layout/Navbar'
import TopBar from '@/components/layout/TopBar'
import Footer from '@/components/layout/Footer'

export const metadata = {
  title: 'Travel Services - VyaTrips Luxury Travel',
  description: 'Explore our comprehensive travel services including flight booking, hotel reservations, visa assistance, travel insurance, and more.',
}

export default function ServicesPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <ServicesHero />
        <ServicesCategories />
        <ServicesGrid />
        <ServicesProcess />
        <ServicesWhyChoose />
        <ServicesTestimonials />
        <ServicesCTA />
      </main>
      <Footer />
    </>
  )
}