'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Shield, Users, Globe, Clock, Star, Headset } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Trusted & Reliable',
    description: '20+ years of excellence in travel with thousands of satisfied customers.',
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Certified travel professionals with deep local knowledge.',
  },
  {
    icon: Globe,
    title: 'Global Network',
    description: 'Partnerships with top hotels and airlines worldwide.',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock assistance for all your travel needs.',
  },
  {
    icon: Star,
    title: 'Premium Quality',
    description: 'Handpicked hotels, curated experiences, and exceptional service.',
  },
  {
    icon: Headset,
    title: 'Personalized Care',
    description: 'Tailored itineraries that match your preferences perfectly.',
  },
]

export default function PackagesWhyChoose() {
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
            Why Travel With{' '}
            <span style={{ color: '#0F766E' }}>VyaTrips</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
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
                  className="relative flex gap-4 sm:gap-5 rounded-2xl p-5 sm:p-6 md:p-7 transition-all duration-500 h-full overflow-hidden
                    hover:shadow-[0_16px_40px_rgba(15,23,42,0.06)]"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E7ECF2',
                    borderLeft: '4px solid #0F766E',
                  }}
                >
                  <div
                    className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full flex-shrink-0 transition-all duration-500
                      group-hover:bg-[#0F766E]"
                    style={{
                      backgroundColor: '#F0FDFA',
                    }}
                  >
                    <Icon
                      size={20}
                      strokeWidth={1.75}
                      className="transition-colors duration-500 group-hover:text-white"
                      style={{ color: '#0F766E' }}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3
                      className="text-sm sm:text-base md:text-lg font-bold mb-1.5 sm:mb-2"
                      style={{ color: '#0F172A' }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="text-xs sm:text-sm leading-relaxed"
                      style={{ color: '#64748B' }}
                    >
                      {feature.description}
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