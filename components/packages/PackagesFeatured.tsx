'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { MapPin } from 'lucide-react'

const featuredPackages = [
  {
    name: 'Kerala Backwaters',
    location: 'Kerala, India',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800&h=500&fit=crop',
    featured: true,
  },
  {
    name: 'Rajasthan Royal Journey',
    location: 'Rajasthan, India',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&h=500&fit=crop',
    featured: true,
  },
]

export default function PackagesFeatured() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-10 pb-10 sm:pt-14 sm:pb-14 md:pt-16 md:pb-16 lg:pt-20 lg:pb-20 xl:pt-24 xl:pb-24 overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight px-2 sm:px-0"
            style={{
              color: '#0F172A',
              fontFamily: "'Playfair Display', 'Georgia', serif",
            }}
          >
            Most{' '}
            <span style={{ color: '#0F766E' }}>Popular</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
          {featuredPackages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group"
            >
              <div
                className="relative rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-500
                  hover:-translate-y-2 hover:shadow-[0_24px_80px_rgba(15,23,42,0.10)]"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(231,238,242,0.6)',
                }}
              >
                <div className="relative h-[200px] sm:h-[240px] md:h-[260px] lg:h-[280px] overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.2) 100%)',
                    }}
                  />
                  <div
                    className="absolute top-3 sm:top-4 left-3 sm:left-4 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-semibold"
                    style={{
                      backgroundColor: '#0F766E',
                      color: '#FFFFFF',
                    }}
                  >
                    Featured
                  </div>
                </div>

                <div className="p-5 sm:p-6 md:p-7 lg:p-8">
                  <h3
                    className="text-lg sm:text-xl md:text-2xl font-bold leading-snug mb-1.5 sm:mb-2"
                    style={{
                      color: '#0F172A',
                      fontFamily: "'Playfair Display', 'Georgia', serif",
                    }}
                  >
                    {pkg.name}
                  </h3>

                  <div className="flex items-center gap-1 sm:gap-1.5">
                    <MapPin size={14} style={{ color: '#94A3B8' }} />
                    <span className="text-xs sm:text-sm" style={{ color: '#64748B' }}>
                      {pkg.location}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}