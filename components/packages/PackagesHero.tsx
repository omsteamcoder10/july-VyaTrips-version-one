'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'

export default function PackagesHero() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-14 pb-12 sm:pt-20 sm:pb-16 md:pt-24 md:pb-20 lg:pt-28 lg:pb-24 xl:pt-32 xl:pb-28 overflow-hidden"
      style={{ 
        backgroundColor: '#E8F4FD',
        background: 'linear-gradient(180deg, #D4EAF7 0%, #E8F4FD 50%, #FFFFFF 100%)',
      }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] sm:w-[700px] md:w-[800px] h-[400px] sm:h-[450px] md:h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle at center, rgba(59,130,246,0.12) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Secondary glow - teal */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 right-0 w-[300px] sm:w-[400px] md:w-[500px] h-[250px] sm:h-[320px] md:h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle at center, rgba(15,118,110,0.06) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Spacer - moves content down on mobile, tablet and small screens */}
        <div className="h-8 sm:h-12 md:h-16 lg:h-0"></div>
        
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-3 sm:mb-4 md:mb-5 lg:mb-6 px-2 sm:px-0"
            style={{
              color: '#0F172A',
              fontFamily: "'Playfair Display', 'Georgia', serif",
            }}
          >
            Discover Your{' '}
            <span style={{ color: '#0F766E' }}>Perfect</span>
            <br />
            Getaway
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xs sm:text-sm md:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed px-4 sm:px-0"
            style={{ color: '#64748B' }}
          >
            Explore our curated collection of luxury tour packages. From exotic beaches
            to mountain retreats, find the perfect destination for your next adventure.
          </motion.p>
        </div>
      </div>
    </section>
  )
}