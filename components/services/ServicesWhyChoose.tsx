'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Shield, Users, Globe, Clock, Star, Headset } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Trusted Service',
    description: '20+ years of excellence with thousands of satisfied customers worldwide.',
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Certified travel professionals with deep local knowledge and expertise.',
  },
  {
    icon: Globe,
    title: 'Global Network',
    description: 'Partnerships with top hotels, airlines, and service providers globally.',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock assistance for all your travel needs, anytime, anywhere.',
  },
  {
    icon: Star,
    title: 'Premium Quality',
    description: 'Handpicked services and curated experiences for exceptional travel.',
  },
  {
    icon: Headset,
    title: 'Personalized Care',
    description: 'Tailored solutions that match your preferences and travel style.',
  },
]

export default function ServicesWhyChoose() {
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
              Why Choose Us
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
            <span style={{ color: '#0F766E' }}>VyaTrips</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="group"
              >
                <div
                  className="relative p-6 sm:p-8 transition-all duration-500 h-full overflow-hidden
                    hover:-translate-y-2"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    clipPath: 'polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%)',
                  }}
                >
                  {/* Diagonal corner fill */}
                  <div
                    className="absolute top-0 right-0 w-7 h-7 transition-all duration-500 group-hover:w-9 group-hover:h-9"
                    style={{
                      backgroundColor: '#0F766E',
                      clipPath: 'polygon(100% 0, 0 0, 100% 100%)',
                    }}
                  />

                  <div
                    className="flex items-center justify-center w-12 h-12 rounded-xl mb-4 transition-all duration-500
                      group-hover:scale-110"
                    style={{
                      backgroundColor: '#F0FDFA',
                      border: '1px solid #CCFBF1',
                    }}
                  >
                    <Icon size={22} strokeWidth={1.75} style={{ color: '#0F766E' }} />
                  </div>

                  <h3
                    className="text-base sm:text-lg font-bold mb-2"
                    style={{ color: '#0F172A' }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: '#64748B' }}
                  >
                    {feature.description}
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