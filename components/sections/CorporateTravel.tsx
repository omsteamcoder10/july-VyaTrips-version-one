'use client'

import { motion, useInView, useMotionValue, useMotionTemplate } from 'framer-motion'
import { useRef, useState } from 'react'
import {
  Bus,
  CarTaxiFront,
  Car,
  Plane,
  Hotel,
  Map,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react'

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

// ─── Single Flat Service Card ──────────────────────────────────
interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  isActive: boolean
  onClick: () => void
}

function ServiceCard({ icon: Icon, title, description, isActive, onClick }: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  // Track cursor position inside the card for the follow-glow
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  // Glow color - white glow on active blue card, blue glow on inactive white card
  const glowBackground = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, ${
    isActive ? 'rgba(255,255,255,0.25)' : 'rgba(37,99,235,0.18)'
  }, transparent 72%)`

  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full h-full rounded-3xl p-7 sm:p-8 md:p-9 text-left overflow-hidden transition-all duration-500 ease-out"
      style={{
        backgroundColor: isActive ? '#2563EB' : '#FFFFFF',
        boxShadow: isActive
          ? '0 24px 48px -8px rgba(37,99,235,0.45), inset 0 1px 0 rgba(255,255,255,0.15)'
          : '0 2px 12px rgba(15,23,42,0.06), 0 8px 24px rgba(15,23,42,0.04)',
        border: isActive ? '1px solid rgba(255,255,255,0.15)' : '1px solid rgba(226,232,240,0.6)',
      }}
    >
      {/* Cursor-follow glow - always visible on hover, color changes based on active state */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        style={{ background: glowBackground }}
      />

      {/* Subtle shimmer overlay on active card */}
      {isActive && (
        <div className="pointer-events-none absolute inset-0 z-0 opacity-30">
          <div className="absolute -top-1/2 -right-1/2 w-[200%] h-[200%] bg-gradient-to-b from-white/5 via-transparent to-transparent" />
        </div>
      )}

      {/* Content sits above the glow layer */}
      <div className="relative z-10">
        {/* Icon badge */}
        <div
          className="flex items-center justify-center rounded-full mb-6 sm:mb-7 transition-all duration-500"
          style={{
            width: '64px',
            height: '64px',
            background: isActive
              ? 'rgba(255,255,255,0.2)'
              : 'linear-gradient(135deg, #EDF5FF 0%, #DCEEFF 100%)',
            border: isActive ? '2px solid rgba(255,255,255,0.3)' : 'none',
          }}
        >
          <Icon 
            size={26} 
            strokeWidth={1.5} 
            style={{ 
              color: isActive ? '#FFFFFF' : '#2563EB',
              transition: 'color 0.5s ease',
            }} 
          />
        </div>

        {/* Title */}
        <h3
          className="text-lg sm:text-xl md:text-[22px] font-bold leading-snug mb-3 sm:mb-4 transition-colors duration-500"
          style={{
            color: isActive ? '#FFFFFF' : '#0F172A',
            fontFamily: "'Playfair Display', 'Georgia', serif",
          }}
        >
          {title}
        </h3>

        {/* Description - removed mb-8 sm:mb-9 since no Learn More below */}
        <p
          className="text-sm leading-relaxed transition-colors duration-500"
          style={{ 
            color: isActive ? 'rgba(255,255,255,0.85)' : '#64748B',
          }}
        >
          {description}
        </p>
      </div>
    </motion.button>
  )
}

// ─── Section ────────────────────────────────────────────────────
export default function CorporateTravel() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })
  const [activeIndex, setActiveIndex] = useState<number | null>(0)

  return (
    <section
      ref={sectionRef}
      className="relative pt-8 pb-14 sm:pt-10 sm:pb-16 md:pt-12 md:pb-20 lg:pt-14 lg:pb-24 overflow-hidden"
      style={{ backgroundColor: '#EAEFF1' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14">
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
            <span style={{ color: '#2563EB' }}>Solutions</span>
          </motion.h2>
        </div>

        {/* Cards Grid - Fully Responsive */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7"
        >
          {services.map((service, index) => (
            <motion.div key={service.title} variants={cardVariants} className="h-full">
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
                isActive={activeIndex === index}
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}