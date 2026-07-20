'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function AboutCTA() {
  const router = useRouter()
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-10 pb-10 sm:pt-14 sm:pb-14 md:pt-16 md:pb-16 lg:pt-20 lg:pb-20 xl:pt-24 xl:pb-24 overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto"
        >
          <div
            className="relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 xl:p-16 text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(30,136,229,0.05), rgba(15,118,110,0.05))',
              border: '1px solid rgba(231,238,242,0.6)',
            }}
          >
            <div
              className="w-12 sm:w-16 md:w-20 h-1 rounded-full mx-auto mb-4 sm:mb-5 md:mb-6"
              style={{ backgroundColor: '#0F766E' }}
            />

            <h2
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-tight mb-3 sm:mb-4 px-2 sm:px-0"
              style={{
                color: '#0F172A',
                fontFamily: "'Playfair Display', 'Georgia', serif",
              }}
            >
              Ready to Begin Your{' '}
              <span style={{ color: '#0F766E' }}>Journey</span>?
            </h2>

            <p
              className="text-xs sm:text-sm md:text-base max-w-2xl mx-auto mb-6 sm:mb-7 md:mb-8 leading-relaxed px-4 sm:px-0"
              style={{ color: '#64748B' }}
            >
              Let us help you create the perfect travel experience. Get in touch with
              our team today and start planning your dream vacation.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 px-4 sm:px-0">
              <button
                onClick={() => router.push('/packages')}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-5 sm:px-6 md:px-7 lg:px-8 py-2.5 sm:py-3 md:py-3.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300
                  hover:shadow-[0_12px_32px_rgba(15,23,42,0.12)] hover:-translate-y-0.5 active:translate-y-0"
                style={{
                  backgroundColor: '#0F766E',
                  color: '#FFFFFF',
                }}
              >
                Explore Packages
                <ArrowRight size={14} strokeWidth={2} />
              </button>
              <button
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-5 sm:px-6 md:px-7 lg:px-8 py-2.5 sm:py-3 md:py-3.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300
                  hover:shadow-[0_12px_32px_rgba(15,23,42,0.06)] hover:-translate-y-0.5 active:translate-y-0"
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#0F172A',
                  border: '1px solid rgba(231,238,242,0.8)',
                }}
              >
                <Phone size={14} strokeWidth={1.5} style={{ color: '#0F766E' }} />
                Contact Us
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}