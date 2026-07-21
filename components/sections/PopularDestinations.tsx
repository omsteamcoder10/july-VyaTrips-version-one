'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const destinations = [
  {
    name: 'Andaman Islands',
    duration: '6 DAYS TOUR',
    description:
      'Crystal-clear waters, coral reefs, and pristine beaches await. Explore Havelock Island, Radhanagar Beach, and enjoy world-class scuba diving in the Bay of Bengal.',
    image: 'https://images.unsplash.com/photo-1540202404-a2f29016b523?w=800&h=600&fit=crop',
  },
  {
    name: 'Kerala Backwaters',
    duration: '5 DAYS TOUR',
    description:
      'Drift through tranquil canals on a traditional houseboat. Experience Ayurveda, spice plantations, and the untouched beauty of God\'s Own Country.',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800&h=600&fit=crop',
  },
  {
    name: 'Leh Ladakh',
    duration: '8 DAYS TOUR',
    description:
      'High-altitude deserts, ancient monasteries, and the mighty Himalayas. A journey through Pangong Lake, Nubra Valley, and breathtaking mountain passes.',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&h=600&fit=crop',
  },
  {
    name: 'Goa Beaches',
    duration: '4 DAYS TOUR',
    description:
      'Sun-kissed shores, vibrant nightlife, and Portuguese heritage. Unwind on Baga Beach, explore Old Goa churches, and savor coastal Konkani cuisine.',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&h=600&fit=crop',
  },
  {
    name: 'Royal Rajasthan',
    duration: '7 DAYS TOUR',
    description:
      'Majestic forts, golden deserts, and royal palaces. Journey through Jaipur, Udaipur, and Jaisalmer for an unforgettable taste of India\'s regal past.',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&h=600&fit=crop',
  },
  {
    name: 'Manali Valley',
    duration: '5 DAYS TOUR',
    description:
      'Snow-capped peaks, pine forests, and adventure sports. From Solang Valley to Rohtang Pass, experience the Himalayas at their most spectacular.',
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
            Explore India&apos;s Most Loved{' '}
            <span style={{ color: '#0F766E' }}>Getaways</span>
          </motion.h2>
          <p className="text-sm text-slate-400 mt-3">Hover over a destination to see details</p>
        </div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-7"
        >
          {destinations.map((dest, index) => (
            <motion.div key={index} variants={cardVariants} className="relative">
              {/* Card - hover to reveal content */}
              <div
                className="group relative rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer select-none
                  transition-all duration-400 ease-out
                  hover:-translate-y-2
                  shadow-[0_8px_32px_rgba(15,23,42,0.08),0_2px_8px_rgba(15,23,42,0.06)]
                  hover:shadow-[0_24px_80px_rgba(15,23,42,0.18),0_8px_24px_rgba(15,23,42,0.12)]"
                style={{ height: '420px' }}
              >
                {/* Image */}
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  draggable={false}
                />

                {/* Gradient overlay - fades in on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-350 ease-out"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(15,23,42,0.05) 0%, rgba(15,23,42,0.35) 45%, rgba(15,23,42,0.88) 100%)',
                  }}
                />

                {/* Name label - visible by default, hides on hover */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 opacity-100 group-hover:opacity-0 transition-opacity duration-250 ease-out">
                  <div
                    className="inline-block px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold"
                    style={{
                      backgroundColor: 'rgba(0,0,0,0.45)',
                      backdropFilter: 'blur(8px)',
                      color: '#FFFFFF',
                    }}
                  >
                    {dest.name}
                  </div>
                </div>

                {/* Full Content - hidden by default, reveals on hover */}
                <div
                  className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 opacity-0 translate-y-3
                    group-hover:opacity-100 group-hover:translate-y-0
                    transition-all duration-350 ease-out pointer-events-none group-hover:pointer-events-auto"
                >
                  <h3
                    className="text-xl sm:text-2xl font-bold leading-tight mb-2"
                    style={{ color: '#FFFFFF', fontFamily: "'Playfair Display', 'Georgia', serif" }}
                  >
                    {dest.name}
                  </h3>

                  <div
                    className="text-[11px] sm:text-xs font-semibold tracking-[0.15em] uppercase pb-3 mb-3"
                    style={{
                      color: 'rgba(255,255,255,0.55)',
                      borderBottom: '1px solid rgba(255,255,255,0.2)',
                    }}
                  >
                    ({dest.duration})
                  </div>

                  <p
                    className="text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3"
                    style={{ color: 'rgba(255,255,255,0.75)' }}
                  >
                    {dest.description}
                  </p>

                <Link
  href="/packages"
  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold tracking-wide uppercase transition-all duration-300 hover:gap-3 hover:shadow-lg"
  style={{ backgroundColor: '#0F766E', color: '#FFFFFF' }}
>
  Book Now
  <ArrowRight size={14} />
</Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}