'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Search, Calendar, CreditCard, CheckCircle } from 'lucide-react'

const steps = [
  {
    icon: Search,
    title: 'Search & Explore',
    description: 'Browse our curated collection of destinations and services.',
    number: '01',
  },
  {
    icon: Calendar,
    title: 'Plan Your Trip',
    description: 'Customize your itinerary with our expert travel planners.',
    number: '02',
  },
  {
    icon: CreditCard,
    title: 'Book & Confirm',
    description: 'Secure your booking with instant confirmation and peace of mind.',
    number: '03',
  },
  {
    icon: CheckCircle,
    title: 'Enjoy Your Journey',
    description: 'Experience a seamless, memorable journey with 24/7 support.',
    number: '04',
  },
]

export default function ServicesProcess() {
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
              How It Works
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
            Simple{' '}
            <span style={{ color: '#0F766E' }}>Process</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="relative group"
              >
                <div
                  className="relative rounded-2xl p-6 sm:p-8 text-center transition-all duration-500
                    hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
                  style={{
                    backgroundColor: '#F8FAFC',
                    border: '1px solid rgba(231,238,242,0.6)',
                  }}
                >
                  {/* Step Number */}
                  <div
                    className="absolute -top-3 -right-3 text-xs font-bold"
                    style={{ color: '#94A3B8' }}
                  >
                    {step.number}
                  </div>

                  <div
                    className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full mx-auto mb-4 transition-all duration-300
                      group-hover:scale-110"
                    style={{
                      backgroundColor: '#EDF5FF',
                    }}
                  >
                    <Icon size={24} strokeWidth={1.5} style={{ color: '#3B82F6' }} />
                  </div>

                  <h3
                    className="text-base sm:text-lg font-bold mb-2"
                    style={{ color: '#0F172A' }}
                  >
                    {step.title}
                  </h3>

                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: '#64748B' }}
                  >
                    {step.description}
                  </p>

                  {/* Connector line */}
                  {index < steps.length - 1 && (
                    <div
                      className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[2px]"
                      style={{
                        backgroundColor: 'rgba(231,238,242,0.8)',
                      }}
                    />
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}