'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Award, Users, Globe, Heart } from 'lucide-react'

export default function AboutStory() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  const stats = [
    { icon: Award, value: '20+', label: 'Years of Excellence' },
    { icon: Users, value: '25K+', label: 'Happy Travelers' },
    { icon: Globe, value: '60+', label: 'Destinations' },
    { icon: Heart, value: '98%', label: 'Satisfaction Rate' },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative pt-10 pb-10 sm:pt-14 sm:pb-14 md:pt-16 md:pb-16 lg:pt-20 lg:pb-20 xl:pt-24 xl:pb-24 overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="order-2 lg:order-1"
          >
            <div
              className="relative rounded-2xl sm:rounded-3xl overflow-hidden"
              style={{
                boxShadow: '0 20px 60px rgba(15,23,42,0.08)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop"
                alt="About VyaTrips"
                className="w-full h-[220px] sm:h-[280px] md:h-[340px] lg:h-[380px] xl:h-[420px] object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0) 50%, rgba(255,255,255,0.1) 100%)',
                }}
              />
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <h2
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-tight mb-3 sm:mb-4"
              style={{
                color: '#0F172A',
                fontFamily: "'Playfair Display', 'Georgia', serif",
              }}
            >
              A Journey That{' '}
              <span style={{ color: '#0F766E' }}>Started</span>
              <br />
              With a Dream
            </h2>

            <p className="text-xs sm:text-sm md:text-base leading-relaxed mb-3 sm:mb-4" style={{ color: '#64748B' }}>
              Founded in 2004, VyaTrips was born from a simple belief: travel should be
              seamless, personal, and extraordinary. What started as a small team of
              passionate travelers has grown into a trusted name in luxury travel.
            </p>

            <p className="text-xs sm:text-sm md:text-base leading-relaxed mb-5 sm:mb-6" style={{ color: '#64748B' }}>
              Today, we're proud to have helped thousands of travelers create memories
              that last a lifetime. Our commitment to excellence and attention to detail
              sets us apart.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="text-center"
                  >
                    <div
                      className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full mx-auto mb-1.5 sm:mb-2"
                      style={{
                        backgroundColor: '#EDF5FF',
                      }}
                    >
                      <Icon size={16} strokeWidth={1.5} style={{ color: '#3B82F6' }} />
                    </div>
                    <div
                      className="text-base sm:text-lg md:text-xl font-bold"
                      style={{ color: '#0F172A' }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="text-[8px] sm:text-[10px] md:text-xs"
                      style={{ color: '#94A3B8' }}
                    >
                      {stat.label}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}