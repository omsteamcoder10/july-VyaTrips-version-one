'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Star, Shield, Users, Globe, Heart, Clock } from 'lucide-react'

const values = [
  {
    icon: Star,
    title: 'Excellence',
    description: 'We strive for perfection in every detail of your journey.',
  },
  {
    icon: Shield,
    title: 'Trust',
    description: 'We build lasting relationships through honesty and reliability.',
  },
  {
    icon: Users,
    title: 'Personalization',
    description: 'Every traveler is unique, and so is every trip we design.',
  },
  {
    icon: Globe,
    title: 'Global Expertise',
    description: 'We bring world-class knowledge to every destination.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'We love what we do, and it shows in every experience.',
  },
  {
    icon: Clock,
    title: 'Timeliness',
    description: 'We respect your time and deliver on every promise.',
  },
]

export default function AboutValues() {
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
            What We{' '}
            <span style={{ color: '#0F766E' }}>Stand For</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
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
                    backgroundColor: '#F0FDFA',
                    border: '1px solid #CCFBF1',
                  }}
                >
                  {/* Decorative circle in corner */}
                  <div
                    className="absolute -top-6 -right-6 w-24 h-24 rounded-full transition-all duration-500
                      group-hover:scale-125"
                    style={{ backgroundColor: 'rgba(15,118,110,0.06)' }}
                  />

                  <div
                    className="relative flex items-center justify-center w-14 h-14 rounded-2xl mb-5 transition-all duration-500
                      group-hover:scale-110"
                    style={{
                      backgroundColor: '#0F766E',
                      boxShadow: '0 8px 20px rgba(15,118,110,0.3)',
                    }}
                  >
                    <Icon size={24} strokeWidth={1.75} style={{ color: '#FFFFFF' }} />
                  </div>

                  <h3
                    className="relative text-base sm:text-lg md:text-xl font-bold mb-2"
                    style={{
                      color: '#0F172A',
                      fontFamily: "'Playfair Display', 'Georgia', serif",
                    }}
                  >
                    {value.title}
                  </h3>

                  <p
                    className="relative text-xs sm:text-sm leading-relaxed"
                    style={{ color: '#3F5D5A' }}
                  >
                    {value.description}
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