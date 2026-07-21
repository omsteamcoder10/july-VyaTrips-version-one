'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const categories = [
  {
    title: 'Domestic Escapes',
    color: '#0D9488',
    description:
      "From the misty hills of Munnar to the golden deserts of Rajasthan, explore India's most breathtaking landscapes with handcrafted itineraries, curated homestays, and local guides who know every hidden trail.",
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900&h=700&fit=crop',
    imageAlt: 'Domestic travel destination',
    imageFirst: true,
  },
  {
    title: 'International Luxury',
    color: '#C9A227',
    description:
      "Discover Europe's timeless cities, Maldives' turquoise lagoons, and Southeast Asia's vibrant culture — every international journey designed with five-star stays, private transfers, and seamless visa assistance.",
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900&h=700&fit=crop',
    imageAlt: 'International luxury destination',
    imageFirst: false,
  },
  {
    title: 'Honeymoon Specials',
    color: '#0D9488',
    description:
      'Celebrate new beginnings with candlelit dinners, private beach cabanas, and romantic hill-station retreats — thoughtfully planned packages that turn your first trip together into a lifelong memory.',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=900&h=700&fit=crop',
    imageAlt: 'Honeymoon destination',
    imageFirst: true,
  },
  {
    title: 'Adventure Expeditions',
    color: '#C9A227',
    description:
      'For the thrill-seekers — trek the Himalayas, dive the Andamans, or camp under the stars in Ladakh. Expertly guided adventure trips with safety-first planning and unforgettable terrain.',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&h=700&fit=crop',
    imageAlt: 'Adventure travel destination',
    imageFirst: false,
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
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

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section
      ref={sectionRef}
      className="relative py-16 sm:py-20 md:py-24 lg:py-28 overflow-hidden"
      style={{ backgroundColor: '#FAFAF7' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          {/* <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-5"
            style={{
              backgroundColor: 'rgba(13,148,136,0.08)',
              border: '1px solid rgba(13,148,136,0.18)',
            }}
          > */}
            {/* <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#0D9488' }} /> */}
            {/* <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: '#0D9488' }}>
              Explore With Us
            </span> */}
          {/* </motion.div> */}

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ color: '#0F172A', fontFamily: "'Playfair Display', 'Georgia', serif" }}
          >
            Journeys Made For You
          </motion.h2>

          {/* <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg leading-relaxed text-slate-500"
          >
            Every trip is different — pick the experience that matches how you want to travel.
          </motion.p> */}
        </div>

        <div className="flex flex-col gap-10 sm:gap-14 md:gap-16">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              transition={{ delay: index * 0.1 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center"
            >
              <div
                className={`relative overflow-hidden rounded-2xl sm:rounded-3xl h-56 xs:h-64 sm:h-72 md:h-80 lg:h-[340px] group shadow-[0_8px_32px_rgba(15,23,42,0.06)] ${
                  cat.imageFirst ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>

              <div className={`px-1 sm:px-2 ${cat.imageFirst ? 'md:order-2' : 'md:order-1'}`}>
                <h3
                  className="text-2xl sm:text-3xl font-bold tracking-tight mb-3 sm:mb-4"
                  style={{ color: cat.color, fontFamily: "'Playfair Display', 'Georgia', serif" }}
                >
                  {cat.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed mb-5 sm:mb-6" style={{ color: '#64748B' }}>
                  {cat.description}
                </p>
                {/* <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 hover:gap-3 hover:shadow-lg"
                  style={{
                    backgroundColor: cat.color,
                    color: '#FFFFFF',
                  }}
                >
                  Learn More
                  <ArrowRight size={15} />
                </Link> */}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}