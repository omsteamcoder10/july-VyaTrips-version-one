'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { MapPin, Star, ArrowRight } from 'lucide-react'

const destinations = [
  {
    name: 'Kerala Backwaters',
    location: 'Kerala, India',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=600&h=400&fit=crop',
    rating: 4.9,
    reviews: 250,
    region: 'South India',
  },
  {
    name: 'Goa Beaches',
    location: 'Goa, India',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&h=400&fit=crop',
    rating: 4.8,
    reviews: 198,
    region: 'West India',
  },
  {
    name: 'Leh Ladakh',
    location: 'Ladakh, India',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&h=400&fit=crop',
    rating: 4.9,
    reviews: 312,
    region: 'North India',
  },
  {
    name: 'Rajasthan',
    location: 'Rajasthan, India',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&h=400&fit=crop',
    rating: 4.7,
    reviews: 186,
    region: 'North India',
  },
  {
    name: 'Manali Valley',
    location: 'Himachal Pradesh, India',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&h=400&fit=crop',
    rating: 4.8,
    reviews: 225,
    region: 'North India',
  },
  {
    name: 'Andaman Islands',
    location: 'Andaman & Nicobar',
    image: 'https://images.unsplash.com/photo-1540202404-a2f29016b523?w=600&h=400&fit=crop',
    rating: 4.9,
    reviews: 278,
    region: 'East India',
  },
  {
    name: 'Munnar Hills',
    location: 'Kerala, India',
    image: 'https://images.unsplash.com/photo-1587923629983-b2a5cf1e3f9d?w=600&h=400&fit=crop',
    rating: 4.8,
    reviews: 165,
    region: 'South India',
  },
  {
    name: 'Ooty Lake',
    location: 'Tamil Nadu, India',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&h=400&fit=crop',
    rating: 4.7,
    reviews: 142,
    region: 'South India',
  },
  {
    name: 'Kashmir Valley',
    location: 'Jammu & Kashmir, India',
    image: 'https://images.unsplash.com/photo-1587923629983-b2a5cf1e3f9d?w=600&h=400&fit=crop',
    rating: 4.9,
    reviews: 301,
    region: 'North India',
  },
]

export default function DestinationsGrid() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-14 pb-14 sm:pt-16 sm:pb-16 md:pt-20 md:pb-20 lg:pt-24 lg:pb-24 overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {destinations.map((dest, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.06 }}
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
                <div className="relative h-[200px] sm:h-[220px] overflow-hidden">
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
                    className="absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-medium"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.9)',
                      color: '#0F172A',
                    }}
                  >
                    {dest.region}
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Star size={14} fill="#F4B740" style={{ color: '#F4B740' }} />
                    <span className="text-sm font-bold" style={{ color: '#0F172A' }}>
                      {dest.rating}
                    </span>
                    <span className="text-sm" style={{ color: '#94A3B8' }}>
                      ({dest.reviews} reviews)
                    </span>
                  </div>

                  <h3
                    className="text-base sm:text-lg font-bold leading-snug mb-1.5"
                    style={{
                      color: '#0F172A',
                      fontFamily: "'Playfair Display', 'Georgia', serif",
                    }}
                  >
                    {dest.name}
                  </h3>

                  <div className="flex items-center gap-1.5 mb-4">
                    <MapPin size={14} style={{ color: '#94A3B8' }} />
                    <span className="text-sm" style={{ color: '#64748B' }}>
                      {dest.location}
                    </span>
                  </div>

                  <button
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300
                      hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)] hover:-translate-y-0.5"
                    style={{
                      backgroundColor: '#0F766E',
                      color: '#FFFFFF',
                    }}
                  >
                    View Details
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