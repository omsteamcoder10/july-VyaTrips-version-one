'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Target, Eye, Heart, Shield } from 'lucide-react'

const items = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To create seamless, personalized travel experiences that exceed expectations and create lasting memories.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description: 'To be the world\'s most trusted travel partner, known for excellence, innovation, and care.',
  },
  {
    icon: Heart,
    title: 'Our Values',
    description: 'Integrity, passion, and attention to detail in everything we do.',
  },
  {
    icon: Shield,
    title: 'Our Promise',
    description: 'We guarantee the best experiences, transparent pricing, and unwavering support.',
  },
]

export default function AboutMission() {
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
            Driven by{' '}
            <span style={{ color: '#0F766E' }}>Purpose</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          {items.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="group"
              >
                <div
                  className="relative rounded-2xl p-6 sm:p-7 md:p-8 transition-all duration-500 h-full overflow-hidden
                    hover:-translate-y-2"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E7ECF2',
                    boxShadow: '0 4px 16px rgba(15,23,42,0.04)',
                  }}
                >
                  {/* Top accent bar - grows on hover */}
                  <div
                    className="absolute top-0 left-0 h-1 w-8 transition-all duration-500 group-hover:w-full rounded-full"
                    style={{ backgroundColor: '#0F766E' }}
                  />

                  <div
                    className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl mb-4 sm:mb-5 transition-all duration-500
                      group-hover:scale-110 group-hover:rotate-3"
                    style={{
                      background: 'linear-gradient(135deg, #0F766E 0%, #115E59 100%)',
                      boxShadow: '0 8px 20px rgba(15,118,110,0.25)',
                    }}
                  >
                    <Icon size={22} strokeWidth={1.75} style={{ color: '#FFFFFF' }} />
                  </div>

                  <h3
                    className="relative text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-2.5"
                    style={{
                      color: '#0F172A',
                      fontFamily: "'Playfair Display', 'Georgia', serif",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="relative text-xs sm:text-sm leading-relaxed"
                    style={{ color: '#64748B' }}
                  >
                    {item.description}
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