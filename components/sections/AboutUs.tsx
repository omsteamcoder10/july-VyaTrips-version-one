'use client'

import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Plane, Compass } from 'lucide-react'

export default function AboutUs() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section className="relative w-full bg-transparent">
      <motion.div
        ref={sectionRef}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full min-h-[400px] sm:min-h-[440px] md:min-h-[480px] lg:min-h-[520px]"
      >
        {/* Full-bleed background image */}
        <Image
          src="/bg/6.png"
          alt="About VyaTrips"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        {/* Readability overlay - darkens image just enough for text, keeps photo visible */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,10,9,0.75) 0%, rgba(6,10,9,0.35) 22%, rgba(6,10,9,0.15) 45%, rgba(6,10,9,0.15) 55%, rgba(6,10,9,0.35) 78%, rgba(6,10,9,0.75) 100%)',
          }}
        />
        {/* Side vignette so left/right text stays readable over busy image areas */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(6,10,9,0.55) 0%, transparent 26%, transparent 74%, rgba(6,10,9,0.55) 100%)',
          }}
        />

        {/* Floating travel motifs */}
        <FloatingIcon Icon={Plane} top="15%" left="5%" delay={0} size={14} />
        <FloatingIcon Icon={Compass} top="22%" left="92%" delay={0.6} size={12} />
        <FloatingIcon Icon={Plane} top="75%" left="6%" delay={1.1} size={12} rotate={-45} />
        <FloatingIcon Icon={Compass} top="82%" left="93%" delay={1.6} size={14} />

        {/* Content grid over the image */}
        <div className="relative z-10 flex flex-col h-full px-6 sm:px-10 md:px-14 lg:px-16 pt-10 sm:pt-12 md:pt-14 pb-8 sm:pb-10 md:pb-12 min-h-[400px] sm:min-h-[440px] md:min-h-[480px] lg:min-h-[520px]">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex justify-center mb-3 sm:mb-4"
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full"
              style={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#5EEAD4' }} />
              <span
                className="text-[11px] sm:text-xs font-semibold tracking-[0.15em] uppercase"
                style={{ color: '#5EEAD4' }}
              >
                Our Story
              </span>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
            style={{
              color: '#F8FAFC',
              fontFamily: "'Playfair Display', 'Georgia', serif",
              textShadow: '0 2px 20px rgba(0,0,0,0.4)',
            }}
          >
            About{' '}
            <span style={{ color: '#5EEAD4' }}>VyaTrips</span>
          </motion.h2>

          {/* Spacer pushes text blocks toward vertical middle */}
          <div className="flex-1" />

          {/* Left / center-emblem / right content row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-5 items-center">
            {/* Left text */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-center lg:text-left"
            >
              <p
                className="text-xs sm:text-sm leading-relaxed"
                style={{ color: '#E2E8F0', lineHeight: 1.75, textShadow: '0 1px 12px rgba(0,0,0,0.5)' }}
              >
                For over a decade, we&apos;ve been turning travel dreams into
                carefully crafted journeys — pairing local expertise with
                genuine care for every traveler.
              </p>
              <div className="mt-4 flex items-center justify-center lg:justify-start gap-6">
                <div>
                  <p
                    className="text-xl sm:text-2xl font-bold"
                    style={{ color: '#F8FAFC', fontFamily: "'Playfair Display', serif" }}
                  >
                    12+
                  </p>
                  <p className="text-[10px] sm:text-xs mt-0.5" style={{ color: '#CBD5E1' }}>
                    Years of Trust
                  </p>
                </div>
                <div>
                  <p
                    className="text-xl sm:text-2xl font-bold"
                    style={{ color: '#F8FAFC', fontFamily: "'Playfair Display', serif" }}
                  >
                    60+
                  </p>
                  <p className="text-[10px] sm:text-xs mt-0.5" style={{ color: '#CBD5E1' }}>
                    Destinations
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Center emblem badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2, type: 'spring', stiffness: 120 }}
              className="flex justify-center order-first lg:order-none"
            >
              <div
                className="flex items-center justify-center rounded-full"
                style={{
                  width: '56px',
                  height: '56px',
                  background: 'linear-gradient(135deg, #2563EB 0%, #0F766E 100%)',
                  boxShadow: '0 12px 32px rgba(37,99,235,0.4)',
                  border: '3px solid rgba(255,255,255,0.2)',
                }}
              >
                <Compass size={24} strokeWidth={1.5} color="#FFFFFF" />
              </div>
            </motion.div>

            {/* Right text */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-center lg:text-left"
            >
              <p
                className="text-xs sm:text-sm leading-relaxed"
                style={{ color: '#E2E8F0', lineHeight: 1.75, textShadow: '0 1px 12px rgba(0,0,0,0.5)' }}
              >
                From honeymoon escapes to corporate retreats, our team
                handles every detail — so all you have to do is arrive
                and enjoy the moment.
              </p>
              <div className="mt-4 flex items-center justify-center lg:justify-start gap-6">
                <div>
                  <p
                    className="text-xl sm:text-2xl font-bold"
                    style={{ color: '#F8FAFC', fontFamily: "'Playfair Display', serif" }}
                  >
                    25K+
                  </p>
                  <p className="text-[10px] sm:text-xs mt-0.5" style={{ color: '#CBD5E1' }}>
                    Happy Travelers
                  </p>
                </div>
                <div>
                  <p
                    className="text-xl sm:text-2xl font-bold"
                    style={{ color: '#F8FAFC', fontFamily: "'Playfair Display', serif" }}
                  >
                    4.9★
                  </p>
                  <p className="text-[10px] sm:text-xs mt-0.5" style={{ color: '#CBD5E1' }}>
                    Average Rating
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

// ─── Floating decorative icon ────────────────────────────────────
function FloatingIcon({
  Icon,
  top,
  left,
  delay,
  size = 14,
  rotate = 0,
}: {
  Icon: typeof Plane
  top: string
  left: string
  delay: number
  size?: number
  rotate?: number
}) {
  return (
    <motion.div
      className="absolute pointer-events-none hidden sm:block z-10"
      style={{ top, left, transform: `rotate(${rotate}deg)` }}
      animate={{
        y: [0, -12, 0],
        opacity: [0.35, 0.7, 0.35],
      }}
      transition={{
        duration: 4.5,
        repeat: Infinity,
        delay,
        ease: 'easeInOut',
      }}
    >
      <Icon size={size} strokeWidth={1.5} color="#5EEAD4" />
    </motion.div>
  )
}