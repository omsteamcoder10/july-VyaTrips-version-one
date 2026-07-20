import PackagesHero from '@/components/packages/PackagesHero'
import PackagesFilter from '@/components/packages/PackagesFilter'
import PackagesGrid from '@/components/packages/PackagesGrid'
import PackagesFeatured from '@/components/packages/PackagesFeatured'
import PackagesCategories from '@/components/packages/PackagesCategories'
import PackagesWhyChoose from '@/components/packages/PackagesWhyChoose'
import PackagesTestimonials from '@/components/packages/PackagesTestimonials'
import PackagesCTA from '@/components/packages/PackagesCTA'
import Navbar from '@/components/layout/Navbar'
import TopBar from '@/components/layout/TopBar'
import Footer from '@/components/layout/Footer'

export const metadata = {
  title: 'Tour Packages - VyaTrips Luxury Travel',
  description: 'Explore our curated collection of luxury tour packages. From domestic getaways to international adventures, find your perfect travel experience.',
}

export default function PackagesPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <PackagesHero />
        {/* <PackagesFilter /> */}
        <PackagesCategories />
        <PackagesGrid />
        <PackagesFeatured />
        <PackagesWhyChoose />
        <PackagesTestimonials />
        <PackagesCTA />
      </main>
      <Footer />
    </>
  )
}