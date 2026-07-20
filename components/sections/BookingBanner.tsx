'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'

export default function BookingBanner() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-14 pb-14 sm:pt-16 sm:pb-16 md:pt-20 md:pb-20 lg:pt-24 lg:pb-24 overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      {/* Blue radial glow - top left */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '-15%',
          left: '-8%',
          width: '600px',
          height: '600px',
          background:
            'radial-gradient(circle at center, rgba(59,130,246,0.07) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />

      {/* Warm gold glow - bottom right */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '-15%',
          right: '-8%',
          width: '500px',
          height: '500px',
          background:
            'radial-gradient(circle at center, rgba(244,183,64,0.05) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div
            className="relative bg-white rounded-2xl sm:rounded-3xl p-8 sm:p-10 md:p-14 lg:p-16 text-center transition-all duration-500 ease-out
              hover:shadow-[0_24px_80px_rgba(15,23,42,0.08),0_8px_24px_rgba(15,23,42,0.05)]
              shadow-[0_4px_24px_rgba(15,23,42,0.05),0_1px_4px_rgba(15,23,42,0.03)]
              border border-[rgba(231,238,242,0.6)]"
            style={{
              backdropFilter: 'blur(12px)',
              background: 'rgba(255,255,255,0.92)',
            }}
          >
            {/* Decorative top accent */}
            <div
              className="w-16 sm:w-20 h-1 rounded-full mx-auto mb-6 sm:mb-8"
              style={{ backgroundColor: '#0F766E' }}
            />

            {/* Heading */}
            <h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-3 sm:mb-4 px-2 sm:px-0"
              style={{
                color: '#0F172A',
                fontFamily: "'Playfair Display', 'Georgia', serif",
              }}
            >
              Ready to Begin Your{' '}
              <span style={{ color: '#0F766E' }}>Journey</span>?
            </h2>

            {/* Description */}
            <p
              className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-6 sm:mb-8 md:mb-10 leading-relaxed px-4 sm:px-0"
              style={{ color: '#64748B' }}
            >
              Book your dream vacation today and let us handle all the details for an unforgettable experience.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 px-4 sm:px-0">
              <button
                className="inline-flex items-center justify-center gap-2 sm:gap-2.5 px-6 sm:px-7 py-2.5 sm:py-3 md:py-3.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ease-out
                  hover:shadow-[0_12px_32px_rgba(15,23,42,0.12)] hover:-translate-y-0.5 active:translate-y-0"
                style={{
                  backgroundColor: '#0F766E',
                  color: '#FFFFFF',
                }}
              >
                Browse Packages
                <ArrowRight size={14} strokeWidth={2} />
              </button>

              <button
                className="inline-flex items-center justify-center gap-2 sm:gap-2.5 px-6 sm:px-7 py-2.5 sm:py-3 md:py-3.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ease-out
                  hover:shadow-[0_12px_32px_rgba(15,23,42,0.06)] hover:-translate-y-0.5 active:translate-y-0"
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#0F172A',
                  border: '1px solid rgba(231,238,242,0.8)',
                }}
              >
                <Phone size={14} strokeWidth={1.5} style={{ color: '#0F766E' }} />
                Call Now
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}