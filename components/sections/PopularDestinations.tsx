'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'

const destinations = [
  {
    name: 'Andaman Islands',
    location: 'Andaman & Nicobar',
    image: 'https://images.unsplash.com/photo-1540202404-a2f29016b523?w=800&h=600&fit=crop',
  },
  {
    name: 'Kerala Backwaters',
    location: 'Kerala, India',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800&h=600&fit=crop',
  },
  {
    name: 'Leh Ladakh',
    location: 'Ladakh, India',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&h=600&fit=crop',
  },
  {
    name: 'Goa Beaches',
    location: 'Goa, India',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&h=600&fit=crop',
  },
  {
    name: 'Royal Rajasthan',
    location: 'Rajasthan, India',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&h=600&fit=crop',
  },
  {
    name: 'Manali Valley',
    location: 'Himachal Pradesh, India',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&h=600&fit=crop',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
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

export default function PopularDestinations() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-10 pb-10 sm:pt-14 sm:pb-14 md:pt-20 md:pb-20 lg:pt-24 lg:pb-24 overflow-hidden"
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
            Explore India's Most Loved{' '}
            <span style={{ color: '#0F766E' }}>Getaways</span>
          </motion.h2>
        </div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-7"
        >
          {destinations.map((dest, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group relative"
            >
              {/* Card - full image with overlay */}
              <div
                className="relative rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-500 ease-out
                  hover:-translate-y-2 hover:shadow-[0_24px_80px_rgba(15,23,42,0.12),0_8px_24px_rgba(15,23,42,0.08)]
                  shadow-[0_8px_32px_rgba(15,23,42,0.06),0_2px_8px_rgba(15,23,42,0.04)]
                  cursor-pointer"
                style={{ height: '280px' }}
              >
                {/* Image */}
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Gradient overlay - darker at bottom for text readability */}
                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.65) 100%)',
                  }}
                />

                {/* Hover overlay - slightly darker */}
                <div
                  className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.4) 100%)',
                  }}
                />

                {/* Bottom Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 md:p-6 lg:p-7">
                  {/* Location Label */}
                  <div className="flex items-center gap-1.5 mb-1.5 sm:mb-2">
                    <MapPin
                      size={10}
                      strokeWidth={1.5}
                      style={{ color: 'rgba(255,255,255,0.6)' }}
                    />
                    <span
                      className="text-[10px] sm:text-xs font-semibold tracking-[0.15em] uppercase"
                      style={{ color: 'rgba(255,255,255,0.6)' }}
                    >
                      {dest.location}
                    </span>
                  </div>

                  {/* Destination Name */}
                  <h3
                    className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold leading-tight line-clamp-2"
                    style={{
                      color: '#FFFFFF',
                      fontFamily: "'Playfair Display', 'Georgia', serif",
                    }}
                  >
                    {dest.name}
                  </h3>
                </div>

                {/* Bottom Right Floating Circle Button */}
                <div
                  className="absolute bottom-4 sm:bottom-5 md:bottom-6 lg:bottom-7 right-4 sm:right-5 md:right-6 lg:right-7 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center shadow-lg transition-all duration-500 ease-out
                    group-hover:scale-110 group-hover:shadow-[0_8px_24px_rgba(255,255,255,0.2)]"
                  style={{
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  <ArrowRight
                    size={14}
                    strokeWidth={2}
                    style={{ color: '#0F766E' }}
                    className="transition-transform duration-500 ease-out group-hover:translate-x-0.5"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}