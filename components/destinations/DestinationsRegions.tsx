'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Compass, Mountain, Waves, Building, Trees, Sun } from 'lucide-react'

const regions = [
  { icon: Sun, name: 'South India', count: 12 },
  { icon: Mountain, name: 'North India', count: 15 },
  { icon: Waves, name: 'West India', count: 8 },
  { icon: Trees, name: 'East India', count: 6 },
  { icon: Building, name: 'Heritage Sites', count: 10 },
  { icon: Compass, name: 'International', count: 9 },
]

export default function DestinationsRegions() {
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
              Regions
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
            Explore By{' '}
            <span style={{ color: '#0F766E' }}>Region</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 md:gap-6">
          {regions.map((region, index) => {
            const Icon = region.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
                className="group"
              >
                <div
                  className="relative rounded-2xl pt-8 pb-5 sm:pb-6 px-5 sm:px-6 text-center transition-all duration-500 cursor-pointer
                    hover:-translate-y-2"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                  }}
                >
                  {/* Icon ring, half overlapping the card top edge */}
                  <div
                    className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-500
                      group-hover:-translate-y-1"
                    style={{
                      backgroundColor: '#0F766E',
                      border: '4px solid #FFFFFF',
                      boxShadow: '0 6px 16px rgba(15,118,110,0.25)',
                    }}
                  >
                    <Icon size={20} strokeWidth={1.75} style={{ color: '#FFFFFF' }} />
                  </div>

                  <div className="pt-2">
                    <h3
                      className="text-sm sm:text-base font-semibold mb-1"
                      style={{ color: '#0F172A' }}
                    >
                      {region.name}
                    </h3>
                    <div
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full"
                      style={{ backgroundColor: '#F0FDFA' }}
                    >
                      <span
                        className="text-[11px] font-bold"
                        style={{ color: '#0F766E' }}
                      >
                        {region.count}
                      </span>
                      <span className="text-[10px]" style={{ color: '#5F8A85' }}>
                        Destinations
                      </span>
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