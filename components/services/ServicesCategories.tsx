'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Plane, Hotel, Car, Map, Shield, Headset, Bus, Umbrella } from 'lucide-react'

const categories = [
  { icon: Plane, name: 'Flight Booking', count: 120, color: '#3B82F6' },
  { icon: Hotel, name: 'Hotel Reservations', count: 85, color: '#0F766E' },
  { icon: Car, name: 'Car Rentals', count: 45, color: '#F4B740' },
  { icon: Bus, name: 'Bus Tickets', count: 60, color: '#8B5CF6' },
  { icon: Map, name: 'Tour Packages', count: 180, color: '#EC4899' },
  { icon: Shield, name: 'Travel Insurance', count: 30, color: '#10B981' },
  { icon: Headset, name: '24/7 Support', count: 50, color: '#F59E0B' },
  { icon: Umbrella, name: 'Custom Trips', count: 75, color: '#6366F1' },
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
                  className="relative rounded-2xl p-5 sm:p-6 text-center transition-all duration-500 cursor-pointer
                    hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
                  style={{
                    backgroundColor: '#F8FAFC',
                    border: '1px solid rgba(231,238,242,0.6)',
                  }}
                >
                  <div
                    className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full mx-auto mb-3 transition-all duration-300
                      group-hover:scale-110"
                    style={{
                      backgroundColor: '#EDF5FF',
                    }}
                  >
                    <Icon size={22} strokeWidth={1.5} style={{ color: '#3B82F6' }} />
                  </div>
                  <h3
                    className="text-sm sm:text-base font-semibold"
                    style={{ color: '#0F172A' }}
                  >
                    {category.name}
                  </h3>
                  <p
                    className="text-xs"
                    style={{ color: '#94A3B8' }}
                  >
                    {category.count} Services
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}