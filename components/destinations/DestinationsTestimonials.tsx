'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Priya Rajendran',
    location: 'Chennai, Tamil Nadu',
    rating: 5,
    text: 'VyaTrips made our honeymoon in Bali absolutely magical. The attention to detail and personalized service exceeded our expectations.',
  },
  {
    name: 'Karthik Subramaniam',
    location: 'Coimbatore, Tamil Nadu',
    rating: 5,
    text: 'Our European tour was flawlessly executed. From luxury hotels to guided tours, everything was top-notch.',
  },
  {
    name: 'Meenakshi Sundaram',
    location: 'Madurai, Tamil Nadu',
    rating: 5,
    text: 'The Kerala backwaters tour was breathtaking! VyaTrips curated an unforgettable experience with amazing houseboat stays.',
  },
]

export default function DestinationsTestimonials() {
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
              Testimonials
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
            What Our{' '}
            <span style={{ color: '#0F766E' }}>Travelers Say</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group"
            >
              <div
                className="relative rounded-2xl p-6 sm:p-8 transition-all duration-500 h-full
                  hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
                style={{
                  backgroundColor: '#F8FAFC',
                  border: '1px solid rgba(231,238,242,0.6)',
                }}
              >
                <div className="flex gap-1 mb-4">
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
                <p
                  className="text-sm leading-relaxed mb-4 italic"
                  style={{ color: '#475569' }}
                >
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div>
                  <h4
                    className="text-sm font-bold"
                    style={{ color: '#0F172A' }}
                  >
                    {testimonial.name}
                  </h4>
                  <p
                    className="text-xs"
                    style={{ color: '#94A3B8' }}
                  >
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}