'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Plane, Hotel, Car, Map, Shield, Headset, Bus, Umbrella } from 'lucide-react'

const categories = [
  { icon: Plane, name: 'Flight Booking', count: 120 },
  { icon: Hotel, name: 'Hotel Reservations', count: 85 },
  { icon: Car, name: 'Car Rentals', count: 45 },
  { icon: Bus, name: 'Bus Tickets', count: 60 },
  { icon: Map, name: 'Tour Packages', count: 180 },
  { icon: Shield, name: 'Travel Insurance', count: 30 },
  { icon: Headset, name: '24/7 Support', count: 50 },
  { icon: Umbrella, name: 'Custom Trips', count: 75 },
]

export default function ServicesCategories() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-14 pb-14 sm:pt-16 sm:pb-16 md:pt-20 md:pb-20 lg:pt-24 lg:pb-24 overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: '#0F766E' }}
            />
            <span
              className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ color: '#0F766E' }}
            >
              Categories
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight"
            style={{
              color: '#0F172A',
              fontFamily: "'Playfair Display', 'Georgia', serif",
            }}
          >
            What We{' '}
            <span style={{ color: '#0F766E' }}>Offer</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.06 }}
                className="group"
              >
                <div
                  className="relative rounded-2xl p-[1.5px] transition-all duration-500 cursor-pointer
                    hover:-translate-y-2"
                  style={{
                    background: 'linear-gradient(145deg, #CCFBF1, #FFFFFF 40%, #FFFFFF 60%, #CCFBF1)',
                  }}
                >
                  <div
                    className="relative rounded-2xl p-5 sm:p-6 text-center h-full transition-all duration-500"
                    style={{
                      backgroundColor: '#FFFFFF',
                    }}
                  >
                    {/* Soft glow blob behind icon */}
                    <div
                      className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full blur-xl transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                      style={{ backgroundColor: '#0F766E', opacity: 0.15 }}
                    />

                    <div
                      className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full mx-auto mb-3 transition-all duration-500
                        group-hover:scale-110"
                      style={{
                        background: 'linear-gradient(135deg, #0F766E, #14b8a6)',
                        boxShadow: '0 6px 16px rgba(15,118,110,0.25)',
                      }}
                    >
                      <Icon size={20} strokeWidth={1.75} style={{ color: '#FFFFFF' }} />
                    </div>

                    <h3
                      className="relative text-sm sm:text-base font-semibold"
                      style={{ color: '#0F172A' }}
                    >
                      {category.name}
                    </h3>
                    <p
                      className="relative text-xs"
                      style={{ color: '#0F766E' }}
                    >
                      {category.count}+ Services
                    </p>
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