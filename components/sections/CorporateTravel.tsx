'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Bus, CarTaxiFront, Car, Plane, Hotel, Map } from 'lucide-react'

const services = [
  {
    icon: Bus,
    title: 'Bus Ticket Booking',
    description:
      'Book comfortable AC, Sleeper and Volvo buses across India with instant confirmation and affordable fares.',
  },
  {
    icon: CarTaxiFront,
    title: 'Taxi & Cab Services',
    description:
      'Reliable local, airport and outstation taxi services with professional drivers for safe and hassle-free travel.',
  },
  {
    icon: Car,
    title: 'Car Rental Services',
    description:
      'Choose economy, SUV and luxury rental cars for business trips, family vacations and weekend travel.',
  },
  {
    icon: Plane,
    title: 'Flight Booking',
    description:
      'Book domestic and international flights with the best fares, flexible schedules and expert travel assistance.',
  },
  {
    icon: Hotel,
    title: 'Hotel Reservations',
    description:
      'Stay in carefully selected hotels and resorts with premium comfort, great locations and exclusive deals.',
  },
  {
    icon: Map,
    title: 'Holiday Tour Packages',
    description:
      'Explore customized domestic and international tour packages including transport, hotels and sightseeing.',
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

export default function CorporateTravel() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-8 pb-14 sm:pt-10 sm:pb-16 md:pt-12 md:pb-20 lg:pt-14 lg:pb-24 overflow-hidden"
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
        <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14">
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
            Complete Travel{' '}
            <span style={{ color: '#0F766E' }}>Solutions</span>
          </motion.h2>
        </div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-7"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group"
              >
                {/* Card */}
                <div
                  className="relative bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 md:p-8 lg:p-10 transition-all duration-500 ease-out h-full
                    hover:-translate-y-2 hover:shadow-[0_24px_80px_rgba(15,23,42,0.10),0_8px_24px_rgba(15,23,42,0.06)]
                    shadow-[0_4px_24px_rgba(15,23,42,0.05),0_1px_4px_rgba(15,23,42,0.03)]
                    border border-[rgba(231,238,242,0.6)]
                    hover:border-[rgba(59,130,246,0.2)]
                    flex flex-col items-start"
                  style={{
                    backdropFilter: 'blur(12px)',
                    background: 'rgba(255,255,255,0.92)',
                  }}
                >
                  {/* Icon Container */}
                  <div
                    className="flex items-center justify-center mb-4 sm:mb-5 md:mb-6 transition-all duration-500 ease-out
                      group-hover:scale-110 group-hover:shadow-[0_8px_24px_rgba(59,130,246,0.15)]"
                    style={{
                      width: '48px',
                      height: '48px',
                      backgroundColor: '#EDF5FF',
                      borderRadius: '14px',
                    }}
                  >
                    <Icon
                      size={20}
                      strokeWidth={1.5}
                      style={{ color: '#3B82F6' }}
                    />
                  </div>

                  {/* Service Title */}
                  <h3
                    className="text-base sm:text-lg md:text-xl font-bold leading-snug mb-2 sm:mb-3"
                    style={{
                      color: '#0F172A',
                      fontFamily: "'Playfair Display', 'Georgia', serif",
                    }}
                  >
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-xs sm:text-sm leading-relaxed"
                    style={{ color: '#64748B' }}
                  >
                    {service.description}
                  </p>

                  {/* Subtle bottom accent line on hover */}
                  <div
                    className="absolute bottom-0 left-6 right-6 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(59,130,246,0.3), rgba(59,130,246,0.1), transparent)',
                    }}
                  />
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}