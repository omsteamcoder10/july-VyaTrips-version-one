import type { Metadata } from 'next'
import { Poppins, Playfair_Display } from 'next/font/google'
import './globals.css'
import ScrollProgress from '@/components/layout/ScrollProgress'
import BackToTop from '@/components/layout/BackToTop'
import FloatingWhatsApp from '@/components/sections/FloatingWhatsApp'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'VyaTrips.in - Luxury Tours & Travels',
  description: 'Premium travel experiences with VyaTrips. Book domestic and international tours, luxury holidays, and customized travel packages.',
  keywords: 'tours, travels, luxury travel, international tours, domestic tours, holiday packages',
  openGraph: {
    title: 'VyaTrips.in - Luxury Tours & Travels',
    description: 'Premium travel experiences with VyaTrips. Book domestic and international tours, luxury holidays, and customized travel packages.',
    type: 'website',
    url: 'https://vyatrips.in',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VyaTrips.in - Luxury Tours & Travels',
    description: 'Premium travel experiences with VyaTrips.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable}`}>
      <body className="font-poppins bg-white overflow-x-hidden">
        <ScrollProgress />
        {children}
        <BackToTop />
        <FloatingWhatsApp />
      </body>
    </html>
  )
}