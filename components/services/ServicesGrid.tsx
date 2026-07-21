'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Plane, Hotel, Car, Map, Shield, Headset, Bus, Umbrella, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Plane,
    title: 'Flight Booking',
    description: 'Book domestic and international flights with the best fares and flexible schedules.',
    features: ['Best Prices', 'Flexible Dates', '24/7 Support'],
  },
  {
    icon: Hotel,
    title: 'Hotel Reservations',
    description: 'Stay in carefully selected hotels and resorts with premium comfort and great locations.',
    features: ['Luxury Stays', 'Best Rates', 'Instant Confirmation'],
  },
  {
    icon: Car,
    title: 'Car Rentals',
    description: 'Choose from economy, SUV, and luxury rental cars for any occasion.',
    features: ['Wide Selection', 'Competitive Rates', 'Free Cancellation'],
  },
  {
    icon: Bus,
    title: 'Bus Ticket Booking',
    description: 'Book comfortable AC, sleeper, and Volvo buses across India with instant confirmation.',
    features: ['Comfortable Rides', 'Affordable Fares', 'Easy Booking'],
  },
  {
    icon: Map,
    title: 'Holiday Packages',
    description: 'Explore customized domestic and international tour packages with expert guidance.',
    features: ['Custom Itineraries', 'Best Value', 'Expert Guides'],
  },
  {
    icon: Shield,
    title: 'Travel Insurance',
    description: 'Protect your journey with comprehensive travel insurance coverage and peace of mind.',
    features: ['Full Coverage', 'Affordable Plans', 'Quick Claims'],
  },
  {
    icon: Headset,
    title: '24/7 Assistance',
    description: 'Round-the-clock support for all your travel needs, anytime, anywhere.',
    features: ['Instant Help', 'Multi-Language', 'Expert Team'],
  },
  {
    icon: Umbrella,
    title: 'Custom Trips',
    description: 'Create your perfect itinerary with our personalized trip planning service.',
    features: ['Tailor-Made', 'Unique Experiences', 'Local Expertise'],
  },
]

export default function ServicesGrid() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-14 pb-14 sm:pt-16 sm:pb-16 md:pt-20 md:pb-20 lg:pt-24 lg:pb-24 overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.06 }}
                className="group"
              >
                <div
                  className="relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all duration-500 h-full flex flex-col overflow-hidden
                    hover:-translate-y-2"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderBottom: '3px solid #0F766E',
                  }}
                >
                  <div
                    className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl mb-4 transition-all duration-500
                      group-hover:scale-110 group-hover:rotate-3"
                    style={{
                      backgroundColor: '#0F766E',
                      boxShadow: '0 8px 20px rgba(15,118,110,0.25)',
                    }}
                  >
                    <Icon size={24} strokeWidth={1.75} style={{ color: '#FFFFFF' }} />
                  </div>

                  <h3
                    className="text-base sm:text-lg font-bold leading-snug mb-2"
                    style={{
                      color: '#0F172A',
                      fontFamily: "'Playfair Display', 'Georgia', serif",
                    }}
                  >
                    {service.title}
                  </h3>

                  <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: '#64748B' }}
                  >
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {service.features.map((feature, fIndex) => (
                      <span
                        key={fIndex}
                        className="px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium"
                        style={{
                          backgroundColor: '#F0FDFA',
                          color: '#0F766E',
                          border: '1px solid #CCFBF1',
                        }}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-4" style={{ borderTop: '1px solid #F1F5F9' }}>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: '#0F172A' }}
                    >
                      Learn More
                    </span>
                    <div
                      className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-500
                        group-hover:bg-[#0F766E] group-hover:translate-x-1"
                      style={{
                        backgroundColor: '#F0FDFA',
                      }}
                    >
                      <ArrowRight
                        size={15}
                        className="transition-colors duration-500 group-hover:text-white"
                        style={{ color: '#0F766E' }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}