'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Users, Map, Globe, Headset } from 'lucide-react'
import Counter from '@/components/ui/Counter'

const stats = [
  {
    icon: Users,
    value: 25,
    suffix: 'K+',
    label: 'Happy Travelers',
  },
  {
    icon: Map,
    value: 180,
    suffix: '+',
    label: 'Tour Packages',
  },
  {
    icon: Globe,
    value: 60,
    suffix: '+',
    label: 'Destinations',
  },
  {
    icon: Headset,
    value: 0,
    suffix: '',
    label: 'Travel Support',
    isText: true,
    textValue: '24/7',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 80,
      damping: 20,
      duration: 0.8,
    },
  },
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-16 sm:pt-20 md:pt-24 lg:pt-24 xl:pt-28 pb-6 sm:pb-8 md:pb-10 lg:pb-12 overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      {/* Blue radial glow - top left */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '-20%',
          left: '-10%',
          width: '300px',
          height: '300px',
          background:
            'radial-gradient(circle at center, rgba(37,99,235,0.08) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />

      {/* Blue radial glow - bottom right */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '-20%',
          right: '-10%',
          width: '250px',
          height: '250px',
          background:
            'radial-gradient(circle at center, rgba(37,99,235,0.06) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />

      {/* Soft blue glow - center (replaces gold for palette consistency) */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '400px',
          height: '200px',
          background:
            'radial-gradient(ellipse at center, rgba(37,99,235,0.04) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Eyebrow + Heading for professional hierarchy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-14"
        >
          {/* <div
            className="inline-flex items-center gap-2 mb-3 sm:mb-4 px-3 py-1 rounded-full"
            style={{
              backgroundColor: '#EDF5FF',
              border: '1px solid rgba(37,99,235,0.15)',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: '#2563EB' }}
            />
            <span
              className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase"
              style={{ color: '#2563EB' }}
            >
              Trusted Worldwide
            </span>
          </div> */}
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight"
            style={{
              color: '#0F172A',
              fontFamily: "'Playfair Display', 'Georgia', serif",
            }}
          >
            Numbers That{' '}
            <span style={{ color: '#2563EB' }}>Speak</span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                variants={cardVariants}
                className="group relative"
              >
                {/* Floating glass card */}
                <div
                  className="relative rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-7 lg:p-8 xl:p-10 transition-all duration-500 ease-out
                    hover:-translate-y-2
                    shadow-[0_4px_24px_rgba(15,23,42,0.05),0_1px_4px_rgba(15,23,42,0.03)]
                    hover:shadow-[0_32px_64px_-12px_rgba(37,99,235,0.14),0_16px_36px_rgba(15,23,42,0.08)]
                    border border-[#E7EEF2]
                    hover:border-[rgba(37,99,235,0.28)]
                    flex flex-col items-start overflow-hidden"
                  style={{
                    backdropFilter: 'blur(20px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                    background: 'rgba(255,255,255,0.7)',
                    transition:
                      'transform 0.6s cubic-bezier(0.22,1,0.36,1), box-shadow 0.6s cubic-bezier(0.22,1,0.36,1), border-color 0.6s ease',
                  }}
                >
                  {/* Glass inner shine overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.1) 40%, transparent 60%)',
                    }}
                  />

                  {/* Icon container - premium gradient */}
                  <div
                    className="relative flex items-center justify-center rounded-xl sm:rounded-2xl mb-4 sm:mb-5 md:mb-6 transition-all duration-500 ease-out
                      group-hover:scale-110"
                    style={{
                      width: '44px',
                      height: '44px',
                      background: 'linear-gradient(135deg, #EDF5FF 0%, #DCEEFF 100%)',
                      borderRadius: '12px',
                      boxShadow:
                        '0 4px 12px rgba(37,99,235,0.10), inset 0 1px 1px rgba(255,255,255,0.6)',
                    }}
                  >
                    <Icon
                      size={20}
                      strokeWidth={1.5}
                      style={{ color: '#2563EB' }}
                    />
                  </div>

                  {/* Counter */}
                  <div
                    className="relative font-bold tracking-tight leading-none mb-1.5 sm:mb-2"
                    style={{
                      fontSize: 'clamp(28px, 5vw, 44px)',
                      color: '#0F172A',
                      fontFamily: "'Playfair Display', 'Georgia', serif",
                    }}
                  >
                    <Counter
                      end={stat.value}
                      suffix={stat.suffix}
                      isText={stat.isText || false}
                      textValue={stat.textValue || ''}
                    />
                  </div>

                  {/* Label */}
                  <div
                    className="relative font-medium tracking-wide"
                    style={{
                      fontSize: 'clamp(12px, 1.2vw, 15px)',
                      color: '#64748B',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {stat.label}
                  </div>

                  {/* Bottom accent line - always visible thin, glows on hover */}
                  <div
                    className="absolute bottom-0 left-4 sm:left-6 right-4 sm:right-6 h-[2px] rounded-full overflow-hidden"
                    style={{ backgroundColor: '#E7EEF2' }}
                  >
                    <div
                      className="absolute inset-y-0 left-0 rounded-full transition-all duration-500 ease-out"
                      style={{
                        width: '28%',
                        background: 'linear-gradient(90deg, #2563EB, #0F766E)',
                      }}
                    />
                    <div
                      className="absolute inset-y-0 left-0 w-full rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: 'linear-gradient(90deg, #2563EB, #0F766E)',
                      }}
                    />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}