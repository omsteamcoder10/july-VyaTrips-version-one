'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function ContactCTA() {
  const router = useRouter()
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-14 pb-14 sm:pt-16 sm:pb-16 md:pt-20 md:pb-20 lg:pt-24 lg:pb-24 overflow-hidden"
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
            className="relative rounded-3xl p-8 sm:p-10 md:p-14 lg:p-16 text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(30,136,229,0.05), rgba(15,118,110,0.05))',
              border: '1px solid rgba(231,238,242,0.6)',
            }}
          >
            <div
              className="w-16 sm:w-20 h-1 rounded-full mx-auto mb-6"
              style={{ backgroundColor: '#0F766E' }}
            />

            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight mb-4"
              style={{
                color: '#0F172A',
                fontFamily: "'Playfair Display', 'Georgia', serif",
              }}
            >
              Start Your{' '}
              <span style={{ color: '#0F766E' }}>Journey</span>
              <br />
              Today
            </h2>

            <p
              className="text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed"
              style={{ color: '#64748B' }}
            >
              Let us help you create unforgettable memories. Reach out to our team
              and experience the VyaTrips difference.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
              <button
                onClick={() => router.push('/packages')}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm font-semibold transition-all duration-300
                  hover:shadow-[0_12px_32px_rgba(15,23,42,0.12)] hover:-translate-y-0.5"
                style={{
                  backgroundColor: '#0F766E',
                  color: '#FFFFFF',
                }}
              >
                Explore Packages
                <ArrowRight size={16} strokeWidth={2} />
              </button>
              <button
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm font-semibold transition-all duration-300
                  hover:shadow-[0_12px_32px_rgba(15,23,42,0.06)] hover:-translate-y-0.5"
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#0F172A',
                  border: '1px solid rgba(231,238,242,0.8)',
                }}
              >
                <Phone size={16} strokeWidth={1.5} style={{ color: '#0F766E' }} />
                Call Now
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}