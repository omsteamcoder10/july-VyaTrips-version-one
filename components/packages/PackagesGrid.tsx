'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { MapPin } from 'lucide-react'

const packages = [
  {
    name: 'Kerala Backwaters',
    location: 'Kerala, India',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=600&h=400&fit=crop',
  },
  {
    name: 'Goa Beach Escape',
    location: 'Goa, India',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&h=400&fit=crop',
  },
  {
    name: 'Kashmir Paradise',
    location: 'Jammu & Kashmir, India',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&h=400&fit=crop',
  },
  {
    name: 'Rajasthan Royal Journey',
    location: 'Rajasthan, India',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&h=400&fit=crop',
  },
  {
    name: 'Himachal Mountain Retreat',
    location: 'Himachal Pradesh, India',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&h=400&fit=crop',
  },
  {
    name: 'Andaman Island Escape',
    location: 'Andaman Islands, India',
    image: 'https://images.unsplash.com/photo-1540202404-a2f29016b523?w=600&h=400&fit=crop',
  },
]

export default function PackagesGrid() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-10 pb-10 sm:pt-14 sm:pb-14 md:pt-16 md:pb-16 lg:pt-20 lg:pb-20 xl:pt-24 xl:pb-24 overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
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
                {/* Image */}
                <div className="relative h-[180px] sm:h-[200px] md:h-[220px] overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.15) 100%)',
                    }}
                  />
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5 md:p-6">
                  <h3
                    className="text-sm sm:text-base md:text-lg font-bold leading-snug mb-1.5 sm:mb-2"
                    style={{
                      color: '#0F172A',
                      fontFamily: "'Playfair Display', 'Georgia', serif",
                    }}
                  >
                    {pkg.name}
                  </h3>

                  <div className="flex items-center gap-1 sm:gap-1.5">
                    <MapPin size={12} style={{ color: '#94A3B8' }} />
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