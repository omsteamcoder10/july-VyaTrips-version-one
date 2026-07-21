import ContactHero from '@/components/contact/ContactHero'
import ContactForm from '@/components/contact/ContactForm'
import ContactInfo from '@/components/contact/ContactInfo'
import ContactMap from '@/components/contact/ContactMap'
import ContactFaq from '@/components/contact/ContactFaq'
import ContactCTA from '@/components/contact/ContactCTA'
import Navbar from '@/components/layout/Navbar'
import TopBar from '@/components/layout/TopBar'
import Footer from '@/components/layout/Footer'

export const metadata = {
  title: 'Contact Us - VyaTrips Luxury Travel',
  description: 'Get in touch with VyaTrips. Our travel experts are here to help you plan your perfect journey. Call, email, or visit our office in Bengaluru.',
}

export default function ContactPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <ContactHero />
        <ContactInfo />
        <ContactForm />
        {/* <ContactMap /> */}
        {/* <ContactFaq /> */}
        {/* <ContactCTA /> */}
      </main>
      <Footer />
    </>
  )
}