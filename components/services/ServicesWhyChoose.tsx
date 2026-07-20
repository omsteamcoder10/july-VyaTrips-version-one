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
                  className="relative rounded-2xl p-6 sm:p-8 transition-all duration-500 h-full
                    hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
                  style={{
                    backgroundColor: '#F8FAFC',
                    border: '1px solid rgba(231,238,242,0.6)',
                  }}
                >
                  <div
                    className="flex items-center justify-center w-12 h-12 rounded-full mb-4 transition-all duration-300
                      group-hover:scale-110"
                    style={{
                      backgroundColor: '#EDF5FF',
                    }}
                  >
                    <Icon size={22} strokeWidth={1.5} style={{ color: '#3B82F6' }} />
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