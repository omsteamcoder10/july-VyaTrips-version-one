'use client'

import { motion } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { useInView } from 'framer-motion'
import { Award, Globe, Users, Clock, Shield, Headphones, MapPin, Lock, Sparkles, ChevronRight } from 'lucide-react'
import Counter from '@/components/ui/Counter'

const features = [
  {
    icon: Award,
    title: 'Award-Winning Service',
    description: 'Recognized for excellence in travel and hospitality',
  },
  {
    icon: Globe,
    title: 'Global Network',
    description: 'Partnerships with top hotels and airlines worldwide',
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Certified travel professionals with local expertise',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock assistance for all your travel needs',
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

// Floating particles component
const FloatingParticles = () => {
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 2 + Math.random() * 4,
    duration: 15 + Math.random() * 20,
    delay: Math.random() * 10,
  }))

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: 'radial-gradient(circle, rgba(30,136,229,0.3), rgba(38,198,218,0.1))',
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

// Floating clouds component
const FloatingClouds = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 200 + i * 100,
            height: 60 + i * 30,
            top: `${10 + i * 20}%`,
            left: `${-10 + i * 30}%`,
            background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.08), rgba(255,255,255,0.02))',
            filter: 'blur(40px)',
          }}
          animate={{
            x: ['0%', '100%', '0%'],
          }}
          transition={{
            duration: 40 + i * 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}

// World map watermark
const WorldMapWatermark = () => {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-[0.03] flex items-center justify-center">
      <svg viewBox="0 0 800 400" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M200 200 C250 150, 350 150, 400 200 C450 250, 550 250, 600 200" 
          stroke="#1E88E5" strokeWidth="1.5" opacity="0.5"/>
        <circle cx="300" cy="180" r="30" stroke="#26C6DA" strokeWidth="1" opacity="0.4"/>
        <circle cx="500" cy="220" r="25" stroke="#00BFA5" strokeWidth="1" opacity="0.4"/>
        <circle cx="400" cy="200" r="20" stroke="#1E88E5" strokeWidth="1" opacity="0.3"/>
        <path d="M150 200 C200 180, 250 220, 300 200" stroke="#1E88E5" strokeWidth="1" opacity="0.3"/>
        <path d="M450 180 C500 160, 550 200, 600 180" stroke="#26C6DA" strokeWidth="1" opacity="0.3"/>
        <circle cx="250" cy="190" r="8" fill="#1E88E5" opacity="0.3"/>
        <circle cx="550" cy="210" r="8" fill="#26C6DA" opacity="0.3"/>
        <circle cx="350" cy="170" r="6" fill="#00BFA5" opacity="0.3"/>
        <circle cx="650" cy="190" r="6" fill="#1E88E5" opacity="0.3"/>
      </svg>
    </div>
  )
}

// Airplane contrail
const AirplaneContrail = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <motion.div
        className="absolute"
        style={{
          top: '15%',
          right: '10%',
          width: '300px',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)',
          transform: 'rotate(-25deg)',
          filter: 'blur(2px)',
        }}
        animate={{
          width: ['300px', '500px', '300px'],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute"
        style={{
          top: '35%',
          right: '5%',
          width: '200px',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
          transform: 'rotate(-20deg)',
          filter: 'blur(1px)',
        }}
        animate={{
          width: ['200px', '400px', '200px'],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />
    </div>
  )
}

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        })
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative pt-6 sm:pt-8 md:pt-10 lg:pt-12 xl:pt-16 pb-16 sm:pb-20 md:pb-24 lg:pb-28 xl:pb-32 overflow-hidden"
      style={{
        backgroundColor: '#FFFFFF',
      }}
    >
      {/* Gradient shapes - top right */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '-10%',
          right: '-5%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle at center, rgba(30,136,229,0.08) 0%, rgba(38,198,218,0.04) 40%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
        }}
      />

      {/* Gradient shapes - bottom left */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '-10%',
          left: '-5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle at center, rgba(0,191,165,0.07) 0%, rgba(38,198,218,0.04) 40%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
        }}
      />

      {/* Additional gradient shape - center right */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '40%',
          right: '0%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle at center, rgba(30,136,229,0.05) 0%, rgba(38,198,218,0.03) 40%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(50px)',
        }}
      />

      {/* Floating clouds */}
      <FloatingClouds />

      {/* World map watermark */}
      <WorldMapWatermark />

      {/* Floating particles */}
      <FloatingParticles />

      {/* Airplane contrail */}
      <AirplaneContrail />

      {/* Soft blur circles for depth */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(30,136,229,0.03), transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute bottom-1/3 right-1/3 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(38,198,218,0.03), transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute top-2/3 left-1/2 w-48 h-48 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0,191,165,0.03), transparent 70%)',
            filter: 'blur(50px)',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header - Mobile/Tablet only */}
        <div className="text-center mb-10 sm:mb-12 lg:hidden">
          {/* "Why Vyatrips" badge removed */}

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight mb-4 sm:mb-5"
            style={{
              color: '#0F172A',
              fontFamily: "'Playfair Display', 'Georgia', serif",
            }}
          >
            We Make Travel{' '}
            <span style={{ background: 'linear-gradient(135deg, #1E88E5, #26C6DA)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Extraordinary
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed px-4 sm:px-0"
            style={{ color: '#64748B' }}
          >
            Everything you need for a beautiful journey — planned with care and delivered with trust.
          </motion.p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-14 xl:gap-16 items-center">
          {/* Left Column - Premium Image Collage */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative order-2 lg:order-1"
          >
            {/* Main image with glass effect border */}
            <div className="relative">
              <div
                className="relative overflow-hidden transition-all duration-700 ease-out group"
                style={{
                  borderRadius: '24px',
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  boxShadow: '0 20px 60px rgba(30,136,229,0.08), 0 8px 24px rgba(30,136,229,0.04)',
                }}
              >
                <div
                  className="relative"
                  style={{
                    height: '320px',
                    overflow: 'hidden',
                    borderRadius: '24px',
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop"
                    alt="Travel experience"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Glass overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.1) 100%)',
                    }}
                  />
                </div>

                {/* Floating glass stats card - REMOVED */}
                {/* Floating badge - top right - REMOVED */}
              </div>
            </div>

            {/* Small collage images below */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4 sm:mt-6">
              {[
                'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop',
                'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400&h=300&fit=crop',
              ].map((src, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + idx * 0.15 }}
                  className="relative overflow-hidden rounded-xl transition-all duration-500 ease-out hover:scale-[1.02]"
                  style={{
                    height: '120px',
                    background: 'rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 4px 20px rgba(30,136,229,0.04)',
                  }}
                >
                  <img
                    src={src}
                    alt="Travel destination"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)',
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <div className="flex flex-col order-1 lg:order-2">
            {/* Section Header - Desktop only */}
            <div className="hidden lg:block mb-8 xl:mb-10">
              {/* "Why Vyatrips" badge removed */}

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl xl:text-4xl 2xl:text-5xl font-bold leading-tight mb-4 xl:mb-5"
                style={{
                  color: '#0F172A',
                  fontFamily: "'Playfair Display', 'Georgia', serif",
                }}
              >
                We Make Travel{' '}
                <span style={{ background: 'linear-gradient(135deg, #1E88E5, #26C6DA)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Extraordinary
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-base xl:text-lg max-w-xl leading-relaxed"
                style={{ color: '#64748B' }}
              >
                Everything you need for a beautiful journey — planned with care and delivered with trust.
              </motion.p>
            </div>

            {/* Feature Cards Grid - Only 4 premium cards */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5"
            >
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={index}
                    variants={cardVariants}
                    className="group"
                  >
                    <div
                      className="relative rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 transition-all duration-500 ease-out h-full
                        hover:-translate-y-1.5"
                      style={{
                        background: 'rgba(255,255,255,0.7)',
                        backdropFilter: 'blur(12px)',
                        border: '1px solid rgba(255,255,255,0.3)',
                        boxShadow: '0 4px 20px rgba(30,136,229,0.04), 0 1px 4px rgba(30,136,229,0.02)',
                      }}
                    >
                      {/* Card glow on hover */}
                      <div
                        className="absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background: 'radial-gradient(circle at center, rgba(30,136,229,0.06), transparent 70%)',
                          filter: 'blur(20px)',
                        }}
                      />

                      <div className="relative z-10">
                        {/* Icon Container with glass effect */}
                        <div
                          className="flex items-center justify-center mb-3 sm:mb-4 transition-all duration-500 ease-out
                            group-hover:scale-110"
                          style={{
                            width: '40px',
                            height: '40px',
                            background: 'linear-gradient(135deg, rgba(30,136,229,0.08), rgba(38,198,218,0.08))',
                            borderRadius: '12px',
                            border: '1px solid rgba(30,136,229,0.06)',
                          }}
                        >
                          <Icon
                            size={18}
                            strokeWidth={1.5}
                            style={{ color: '#1E88E5' }}
                          />
                        </div>

                        {/* Feature Title */}
                        <h3
                          className="text-sm sm:text-base md:text-lg font-bold leading-snug mb-1.5 sm:mb-2"
                          style={{ color: '#0F172A' }}
                        >
                          {feature.title}
                        </h3>

                        {/* Description */}
                        <p
                          className="text-xs sm:text-sm leading-relaxed"
                          style={{ color: '#64748B' }}
                        >
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>

            {/* Modern Signature/CTA */}
            {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-6 sm:mt-8 flex items-center gap-4 sm:gap-6"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, rgba(30,136,229,0.1), rgba(38,198,218,0.1))',
                    border: '1px solid rgba(30,136,229,0.08)',
                  }}
                >
                  <span className="text-sm font-bold" style={{ background: 'linear-gradient(135deg, #1E88E5, #26C6DA)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    V
                  </span>
                </div>
                <div>
                  <div className="text-xs font-medium" style={{ color: '#0F172A' }}>
                    Vyatrips Travel
                  </div>
                  <div className="text-[10px]" style={{ color: '#94A3B8' }}>
                    Since 2004
                  </div>
                </div>
              </div>

              <div className="h-8 w-px" style={{ background: 'linear-gradient(180deg, rgba(30,136,229,0.1), transparent)' }} />

              <motion.button
                whileHover={{ x: 4 }}
                className="group flex items-center gap-2 text-sm font-medium transition-colors"
                style={{ color: '#1E88E5' }}
              >
                Explore Our Tours
                <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
              </motion.button>
            </motion.div> */}
          </div>
        </div>
      </div>
    </section>
  )
}