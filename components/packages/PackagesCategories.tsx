'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Umbrella, Mountain, Heart, Leaf, Crown, Compass } from 'lucide-react'

const categories = [
  { icon: Umbrella, name: 'Beach', count: 24 },
  { icon: Mountain, name: 'Adventure', count: 18 },
  { icon: Heart, name: 'Honeymoon', count: 15 },
  { icon: Leaf, name: 'Nature', count: 20 },
  { icon: Crown, name: 'Luxury', count: 12 },
  { icon: Compass, name: 'Cultural', count: 16 },
]

export default function PackagesCategories() {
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
            Explore by{' '}
            <span style={{ color: '#0F766E' }}>Category</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
                className="group"
              >
                <div
                  className="relative rounded-xl sm:rounded-2xl p-4 sm:p-5 transition-all duration-500 cursor-pointer overflow-hidden
                    hover:shadow-[0_16px_40px_rgba(15,118,110,0.12)]"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid #E2E8F0',
                  }}
                >
                  {/* Fill background sweep on hover */}
                  <div
                    className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-out
                      group-hover:scale-y-100"
                    style={{ backgroundColor: '#0F766E' }}
                  />

                  <div className="relative flex flex-col items-center text-center">
                    <div
                      className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-lg mb-2 sm:mb-3 transition-all duration-500"
                      style={{
                        backgroundColor: 'transparent',
                        border: '1.5px solid #0F766E',
                      }}
                    >
                      <Icon
                        size={16}
                        strokeWidth={1.75}
                        className="transition-colors duration-500 group-hover:text-white"
                        style={{ color: '#0F766E' }}
                      />
                    </div>
                    <h3
                      className="text-xs sm:text-sm md:text-base font-semibold transition-colors duration-500 group-hover:text-white"
                      style={{ color: '#0F172A' }}
                    >
                      {category.name}
                    </h3>
                    <p
                      className="text-[10px] sm:text-xs transition-colors duration-500 group-hover:text-white/80"
                      style={{ color: '#94A3B8' }}
                    >
                      {category.count} Packages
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