'use client'

import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight, User } from 'lucide-react'

const testimonials = [
  {
    name: 'Priya Rajendran',
    location: 'Chennai, Tamil Nadu',
    rating: 5,
    text: 'VyaTrips made our honeymoon in Bali absolutely magical. The attention to detail and personalized service exceeded our expectations. Every moment was perfectly planned!',
  },
  {
    name: 'Karthik Subramaniam',
    location: 'Coimbatore, Tamil Nadu',
    rating: 5,
    text: 'Our European tour was flawlessly executed. From luxury hotels to guided tours, everything was top-notch. Highly recommend VyaTrips for international travel.',
  },
  {
    name: 'Meenakshi Sundaram',
    location: 'Madurai, Tamil Nadu',
    rating: 5,
    text: 'The Kerala backwaters tour was breathtaking! VyaTrips curated an unforgettable experience with amazing houseboat stays and authentic local cuisine.',
  },
  {
    name: 'Arun Kumar',
    location: 'Tiruchirappalli, Tamil Nadu',
    rating: 5,
    text: 'Professional, reliable, and incredibly detailed. VyaTrips handled our corporate retreat with perfection. Will definitely book again for all our travel needs.',
  },
  {
    name: 'Sridevi Raman',
    location: 'Salem, Tamil Nadu',
    rating: 5,
    text: 'The Dubai luxury package was beyond our expectations. The hotel was spectacular and the desert safari was thrilling. Thank you VyaTrips for an amazing vacation!',
  },
]

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })
  const [featuredIndex, setFeaturedIndex] = useState(0)

  // Get the two smaller cards (next two after featured)
  const getSmallIndices = () => {
    const next1 = (featuredIndex + 1) % testimonials.length
    const next2 = (featuredIndex + 2) % testimonials.length
    return [next1, next2]
  }

  const [small1, small2] = getSmallIndices()

  const nextFeatured = () => {
    setFeaturedIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevFeatured = () => {
    setFeaturedIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const featured = testimonials[featuredIndex]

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
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-14 lg:mb-16">
          {/* Large Editorial Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight px-4 sm:px-0"
            style={{
              color: '#0F172A',
              fontFamily: "'Playfair Display', 'Georgia', serif",
            }}
          >
            Loved By 25,000+{' '}
            <span style={{ color: '#0F766E' }}>Travelers</span>
          </motion.h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-7 md:gap-8">
          {/* Left - Featured Card (3 cols on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3 relative"
          >
            <div
              className="relative bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 md:p-8 lg:p-10 transition-all duration-500 ease-out h-full
                hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(15,23,42,0.10),0_8px_24px_rgba(15,23,42,0.06)]
                shadow-[0_4px_24px_rgba(15,23,42,0.05),0_1px_4px_rgba(15,23,42,0.03)]
                border border-[rgba(231,238,242,0.6)]"
              style={{
                backdropFilter: 'blur(12px)',
                background: 'rgba(255,255,255,0.92)',
              }}
            >
              {/* Large Quotation Mark */}
              <div
                className="absolute top-6 right-6 sm:top-8 sm:right-8 opacity-[0.04] pointer-events-none select-none"
                style={{
                  fontSize: '80px',
                  lineHeight: 1,
                  fontFamily: "'Georgia', serif",
                  color: '#0F172A',
                }}
              >
                &ldquo;
              </div>

              {/* Rating Stars */}
              <div className="flex gap-1 mb-4 sm:mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    strokeWidth={0}
                    fill="#F4B740"
                    style={{ color: '#F4B740' }}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p
                className="text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8 italic"
                style={{
                  color: '#334155',
                  fontStyle: 'italic',
                  lineHeight: 1.8,
                }}
              >
                &ldquo;{featured.text}&rdquo;
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-3 sm:gap-4">
                {/* User Icon Circle */}
                <div
                  className="flex items-center justify-center flex-shrink-0"
                  style={{
                    width: '44px',
                    height: '44px',
                    backgroundColor: '#EDF5FF',
                    borderRadius: '50%',
                  }}
                >
                  <User size={18} strokeWidth={1.5} style={{ color: '#3B82F6' }} />
                </div>
                <div>
                  <h4
                    className="text-sm sm:text-base font-bold"
                    style={{ color: '#0F172A' }}
                  >
                    {featured.name}
                  </h4>
                  <p
                    className="text-xs sm:text-sm"
                    style={{ color: '#64748B' }}
                  >
                    {featured.location}
                  </p>
                </div>
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-2 sm:gap-3 mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[rgba(231,238,242,0.8)]">
                <button
                  onClick={prevFeatured}
                  className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all duration-300
                    hover:shadow-[0_4px_12px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 active:translate-y-0"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid rgba(231,238,242,0.8)',
                  }}
                >
                  <ChevronLeft size={16} strokeWidth={1.5} style={{ color: '#64748B' }} />
                </button>
                <button
                  onClick={nextFeatured}
                  className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all duration-300
                    hover:shadow-[0_4px_12px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 active:translate-y-0"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid rgba(231,238,242,0.8)',
                  }}
                >
                  <ChevronRight size={16} strokeWidth={1.5} style={{ color: '#64748B' }} />
                </button>

                {/* Dots */}
                <div className="flex items-center gap-1.5 sm:gap-2 ml-auto">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setFeaturedIndex(index)}
                      className="rounded-full transition-all duration-300"
                      style={{
                        width: index === featuredIndex ? '16px' : '6px',
                        height: '6px',
                        backgroundColor:
                          index === featuredIndex ? '#0F766E' : 'rgba(15,23,42,0.12)',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Two Smaller Cards (2 cols on desktop) */}
          <div className="lg:col-span-2 flex flex-col gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            {[small1, small2].map((idx, position) => {
              const t = testimonials[idx]
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + position * 0.15 }}
                  className="flex-1 group cursor-pointer"
                  onClick={() => setFeaturedIndex(idx)}
                >
                  <div
                    className="relative bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-7 transition-all duration-500 ease-out h-full
                      hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(15,23,42,0.08),0_4px_12px_rgba(15,23,42,0.05)]
                      shadow-[0_4px_20px_rgba(15,23,42,0.04),0_1px_4px_rgba(15,23,42,0.03)]
                      border border-[rgba(231,238,242,0.6)]
                      hover:border-[rgba(59,130,246,0.2)]"
                    style={{
                      backdropFilter: 'blur(12px)',
                      background: 'rgba(255,255,255,0.92)',
                    }}
                  >
                    {/* Rating Stars */}
                    <div className="flex gap-0.5 mb-2 sm:mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          strokeWidth={0}
                          fill="#F4B740"
                          style={{ color: '#F4B740' }}
                        />
                      ))}
                    </div>

                    {/* Review Text */}
                    <p
                      className="text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5 line-clamp-3"
                      style={{
                        color: '#475569',
                        fontStyle: 'italic',
                      }}
                    >
                      &ldquo;{t.text}&rdquo;
                    </p>

                    {/* Author Info */}
                    <div className="flex items-center gap-2 sm:gap-3">
                      {/* User Icon Circle */}
                      <div
                        className="flex items-center justify-center flex-shrink-0"
                        style={{
                          width: '32px',
                          height: '32px',
                          backgroundColor: '#EDF5FF',
                          borderRadius: '50%',
                        }}
                      >
                        <User size={14} strokeWidth={1.5} style={{ color: '#3B82F6' }} />
                      </div>
                      <div>
                        <h4
                          className="text-xs sm:text-sm font-bold"
                          style={{ color: '#0F172A' }}
                        >
                          {t.name}
                        </h4>
                        <p
                          className="text-[10px] sm:text-xs"
                          style={{ color: '#64748B' }}
                        >
                          {t.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}