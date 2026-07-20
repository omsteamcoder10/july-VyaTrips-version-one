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
                  className="relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all duration-500 h-full
                    hover:-translate-y-2 hover:shadow-[0_24px_80px_rgba(15,23,42,0.08)]"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid rgba(231,238,242,0.6)',
                  }}
                >
                  <div
                    className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl mb-4 transition-all duration-300
                      group-hover:scale-110 group-hover:shadow-[0_8px_24px_rgba(59,130,246,0.15)]"
                    style={{
                      backgroundColor: '#EDF5FF',
                    }}
                  >
                    <Icon size={24} strokeWidth={1.5} style={{ color: '#3B82F6' }} />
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

                  <div className="flex flex-wrap gap-2 mb-4">
                    {service.features.map((feature, fIndex) => (
                      <span
                        key={fIndex}
                        className="px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium"
                        style={{
                          backgroundColor: '#EDF5FF',
                          color: '#3B82F6',
                        }}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <button
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300
                      group-hover:translate-x-1"
                    style={{ color: '#0F766E' }}
                  >
                    Learn More
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}