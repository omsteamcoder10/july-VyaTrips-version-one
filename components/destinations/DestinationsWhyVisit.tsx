'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Globe, Users, Star, Shield, Clock, Camera } from 'lucide-react'

const reasons = [
  {
    icon: Globe,
    title: 'Diverse Experiences',
    description: 'From beaches to mountains, discover the perfect destination for every mood.',
  },
  {
    icon: Users,
    title: 'Local Culture',
    description: 'Immerse yourself in authentic local traditions and warm hospitality.',
  },
  {
    icon: Star,
    title: 'Curated Selection',
    description: 'Handpicked destinations that offer the best value and experiences.',
  },
  {
    icon: Shield,
    title: 'Safe Travel',
    description: 'We prioritize your safety with vetted accommodations and services.',
  },
  {
    icon: Clock,
    title: 'Easy Planning',
    description: 'Streamlined booking process with expert guidance at every step.',
  },
  {
    icon: Camera,
    title: 'Memorable Moments',
    description: 'Create lasting memories with experiences you\'ll cherish forever.',
  },
]

export default function DestinationsWhyVisit() {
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
              Why Visit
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
            Why Travel With{' '}
            <span style={{ color: '#0F766E' }}>Us</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="group"
              >
                <div
                  className="relative rounded-2xl p-6 sm:p-8 transition-all duration-500 h-full overflow-hidden cursor-pointer"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                  }}
                >
                  {/* Full background fill sweep on hover */}
                  <div
                    className="absolute inset-0 origin-top-left scale-0 transition-transform duration-500 ease-out rounded-2xl
                      group-hover:scale-150"
                    style={{ backgroundColor: '#0F766E' }}
                  />

                  <div className="relative">
                    <div
                      className="flex items-center justify-center w-12 h-12 rounded-xl mb-4 transition-all duration-500"
                      style={{
                        backgroundColor: '#F0FDFA',
                      }}
                    >
                      <Icon
                        size={22}
                        strokeWidth={1.75}
                        className="transition-colors duration-500 group-hover:text-[#0F766E]"
                        style={{ color: '#0F766E' }}
                      />
                    </div>
                    <h3
                      className="text-base sm:text-lg font-bold mb-2 transition-colors duration-500 group-hover:text-white"
                      style={{ color: '#0F172A' }}
                    >
                      {reason.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed transition-colors duration-500 group-hover:text-white/85"
                      style={{ color: '#64748B' }}
                    >
                      {reason.description}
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