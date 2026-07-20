'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { MapPin, Star, ArrowRight } from 'lucide-react'

const featuredDestinations = [
  {
    name: 'Kerala Backwaters',
    location: 'Kerala, India',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800&h=500&fit=crop',
    rating: 4.9,
    reviews: 250,
    description: 'Experience the serene backwaters of Kerala with houseboat stays and authentic local cuisine.',
  },
  {
    name: 'Leh Ladakh',
    location: 'Ladakh, India',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&h=500&fit=crop',
    rating: 4.9,
    reviews: 312,
    description: 'Explore the majestic landscapes of Ladakh with thrilling adventures and breathtaking views.',
  },
]

export default function DestinationsFeatured() {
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
              Featured Destinations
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
            Most{' '}
            <span style={{ color: '#0F766E' }}>Popular</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {featuredDestinations.map((dest, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group"
            >
              <div
                className="relative rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-500
                  hover:-translate-y-2 hover:shadow-[0_24px_80px_rgba(15,23,42,0.10)]"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(231,238,242,0.6)',
                }}
              >
                <div className="relative h-[220px] sm:h-[280px] overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.2) 100%)',
                    }}
                  />
                  <div
                    className="absolute top-4 left-4 px-4 py-1.5 rounded-full text-xs font-semibold"
                    style={{
                      backgroundColor: '#0F766E',
                      color: '#FFFFFF',
                    }}
                  >
                    Featured
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Star size={16} fill="#F4B740" style={{ color: '#F4B740' }} />
                    <span className="text-sm font-bold" style={{ color: '#0F172A' }}>
                      {dest.rating}
                    </span>
                    <span className="text-sm" style={{ color: '#94A3B8' }}>
                      ({dest.reviews} reviews)
                    </span>
                  </div>

                  <h3
                    className="text-xl sm:text-2xl font-bold leading-snug mb-2"
                    style={{
                      color: '#0F172A',
                      fontFamily: "'Playfair Display', 'Georgia', serif",
                    }}
                  >
                    {dest.name}
                  </h3>

                  <div className="flex items-center gap-1.5 mb-3">
                    <MapPin size={16} style={{ color: '#94A3B8' }} />
                    <span className="text-sm" style={{ color: '#64748B' }}>
                      {dest.location}
                    </span>
                  </div>

                  <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: '#64748B' }}
                  >
                    {dest.description}
                  </p>

                  <button
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300
                      hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)] hover:-translate-y-0.5"
                    style={{
                      backgroundColor: '#0F766E',
                      color: '#FFFFFF',
                    }}
                  >
                    Explore
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}