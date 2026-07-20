'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { MapPin } from 'lucide-react'

export default function ContactMap() {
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
              Find Us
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
            Visit Our{' '}
            <span style={{ color: '#0F766E' }}>Office</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="rounded-2xl sm:rounded-3xl overflow-hidden"
          style={{
            border: '1px solid rgba(231,238,242,0.6)',
            boxShadow: '0 4px 24px rgba(15,23,42,0.04)',
          }}
        >
          {/* Map Placeholder - Replace with actual map component */}
          <div
            className="relative w-full h-[300px] sm:h-[350px] md:h-[400px] bg-[#F8FAFC] flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #F8FAFC, #EDF5FF)',
            }}
          >
            <div className="text-center">
              <div
                className="flex items-center justify-center w-16 h-16 rounded-full mx-auto mb-3"
                style={{
                  backgroundColor: '#EDF5FF',
                }}
              >
                <MapPin size={28} strokeWidth={1.5} style={{ color: '#3B82F6' }} />
              </div>
              <p className="text-sm" style={{ color: '#64748B' }}>
                VyaTrips Office
              </p>
              <p className="text-xs" style={{ color: '#94A3B8' }}>
                123, MG Road, Bengaluru, Karnataka 560001
              </p>
              <p className="text-xs mt-2" style={{ color: '#94A3B8' }}>
                📍 Interactive map will be displayed here
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}