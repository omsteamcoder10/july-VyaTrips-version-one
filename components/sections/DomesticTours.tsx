'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Star, MapPin, ArrowRight, Users, Calendar, Clock } from 'lucide-react'

const tours = [
  {
    name: 'Kerala Backwaters',
    location: 'Kerala, India',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=600&h=400&fit=crop',
    category: 'Nature',
    features: ['Meals', 'Hotels', 'Sightseeing', 'Guide', 'Transportation'],
  },
  {
    name: 'Goa Beach Escape',
    location: 'Goa, India',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&h=400&fit=crop',
    category: 'Beach',
    features: ['Meals', 'Hotels', 'Sightseeing', 'Guide', 'Transportation'],
  },
  {
    name: 'Kashmir Paradise',
    location: 'Jammu & Kashmir, India',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&h=400&fit=crop',
    category: 'Honeymoon',
    features: ['Meals', 'Hotels', 'Sightseeing', 'Guide', 'Transportation'],
  },
  {
    name: 'Rajasthan Royal Journey',
    location: 'Rajasthan, India',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&h=400&fit=crop',
    category: 'Adventure',
    features: ['Meals', 'Hotels', 'Sightseeing', 'Guide', 'Transportation'],
  },
  {
    name: 'Himachal Mountain Retreat',
    location: 'Himachal Pradesh, India',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&h=400&fit=crop',
    category: 'Adventure',
    features: ['Meals', 'Hotels', 'Sightseeing', 'Guide', 'Transportation'],
  },
  {
    name: 'Andaman Island Escape',
    location: 'Andaman Islands, India',
    image: 'https://images.unsplash.com/photo-1540202404-a2f29016b523?w=600&h=400&fit=crop',
    category: 'Beach',
    features: ['Meals', 'Hotels', 'Sightseeing', 'Guide', 'Transportation'],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 80,
      damping: 20,
      duration: 0.8,
    },
  },
}

export default function DomesticTours() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-10 pb-10 sm:pt-12 sm:pb-14 md:pt-16 md:pb-18 lg:pt-20 lg:pb-20 overflow-hidden"
      style={{ backgroundColor: '#F8FBFF' }}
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
        <div className="text-center mb-8 sm:mb-10 md:mb-14 lg:mb-16">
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
            Domestic Tour{' '}
            <span style={{ color: '#0F766E' }}>Packages</span>
          </motion.h2>
        </div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-7"
        >
          {tours.map((tour, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group"
            >
              {/* Card */}
              <div
                className="relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-500 ease-out
                  hover:-translate-y-2 hover:shadow-[0_24px_80px_rgba(15,23,42,0.10),0_8px_24px_rgba(15,23,42,0.06)]
                  shadow-[0_4px_24px_rgba(15,23,42,0.05),0_1px_4px_rgba(15,23,42,0.03)]
                  border border-[rgba(231,238,242,0.6)]
                  hover:border-[rgba(59,130,246,0.2)]"
                style={{
                  backdropFilter: 'blur(12px)',
                  background: 'rgba(255,255,255,0.92)',
                }}
              >
                {/* Image Container */}
                <div className="relative h-[200px] sm:h-[220px] overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Soft Gradient Overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.15) 100%)',
                    }}
                  />

                  {/* Category Badge - Top Right only */}
                  <div
                    className="absolute top-3 right-3 sm:top-4 sm:right-4 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-semibold shadow-sm"
                    style={{
                      backgroundColor: '#EDF5FF',
                      color: '#3B82F6',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    {tour.category}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 sm:p-5 md:p-6 lg:p-7">
                  {/* Package Title */}
                  <h3
                    className="text-base sm:text-lg md:text-xl font-bold leading-snug mb-1.5 sm:mb-2 line-clamp-2"
                    style={{
                      color: '#0F172A',
                      fontFamily: "'Playfair Display', 'Georgia', serif",
                    }}
                  >
                    {tour.name}
                  </h3>

                  {/* Location */}
                  <div className="flex items-center gap-1 sm:gap-1.5 mb-3 sm:mb-4">
                    <MapPin
                      size={12}
                      strokeWidth={1.5}
                      style={{ color: '#94A3B8' }}
                    />
                    <span
                      className="text-xs sm:text-sm"
                      style={{ color: '#64748B' }}
                    >
                      {tour.location}
                    </span>
                  </div>

                  {/* Feature Tags */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-5">
                    {tour.features.map((feature, fIndex) => (
                      <span
                        key={fIndex}
                        className="px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium"
                        style={{
                          backgroundColor: '#EDF5FF',
                          color: '#3B82F6',
                        }}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Divider */}
                  <div
                    className="w-full h-px mb-3 sm:mb-5"
                    style={{ backgroundColor: 'rgba(231,238,242,0.8)' }}
                  />

                  {/* Bottom Area - View Details Button only */}
                  <div className="flex justify-end">
                    {/* View Details Button */}
                    {/* <button
                      className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-2.5 rounded-full text-[10px] sm:text-xs md:text-sm font-semibold transition-all duration-300 ease-out whitespace-nowrap
                        hover:shadow-[0_8px_24px_rgba(59,130,246,0.2)] hover:-translate-y-0.5 active:translate-y-0"
                      style={{
                        backgroundColor: '#0F766E',
                        color: '#FFFFFF',
                      }}
                    >
                      View Details
                      <ArrowRight
                        size={12}
                        strokeWidth={2}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </button> */}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-6 sm:mt-8 md:mt-10 lg:mt-12"
        >
          <button
            className="inline-flex items-center gap-2 sm:gap-2.5 px-6 sm:px-8 py-2.5 sm:py-3 md:py-3.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ease-out
              hover:shadow-[0_12px_32px_rgba(15,23,42,0.08)] hover:-translate-y-1 active:translate-y-0"
            style={{
              backgroundColor: '#FFFFFF',
              color: '#0F172A',
              border: '1px solid rgba(231,238,242,0.8)',
              boxShadow: '0 4px 16px rgba(15,23,42,0.04)',
            }}
          >
            Browse All Packages
            <ArrowRight
              size={14}
              strokeWidth={2}
              style={{ color: '#0F766E' }}
            />
          </button>
        </motion.div> */}
      </div>
    </section>
  )
}