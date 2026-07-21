'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

type Destination = {
  name: string
  tours: number
  image: string
}

const destinations: Destination[] = [
  { name: 'Europe', tours: 129, image: '/tour/1.webp' },
  { name: 'South East Asia', tours: 60, image: '/tour/2.webp' },
  { name: 'Australia New Zealand', tours: 21, image: '/tour/3.webp' },
  { name: 'America', tours: 39, image: '/tour/4.webp' },
  { name: 'Africa', tours: 12, image: '/tour/5.webp' },
  { name: 'Japan China Korea', tours: 27, image: '/tour/6.webp' },
  { name: 'Rajasthan', tours: 36, image: '/tour/7.webp' },
  { name: 'Kerala', tours: 20, image: '/tour/8.webp' },
  { name: 'Andaman & Nicobar', tours: 5, image: '/tour/9.webp' },
  { name: 'Jammu and Kashmir', tours: 16, image: '/tour/10.webp' },
  { name: 'Leh Ladakh', tours: 15, image: '/tour/11.webp' },
  { name: 'Sikkim Darjeeling', tours: 9, image: '/tour/12.webp' },
]

export default function DestinationCategories() {
  const [active, setActive] = useState<number | null>(3) // 'America' pre-selected
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <section className="relative bg-white py-10 sm:py-12 lg:py-14 overflow-hidden">
      {/* ADDED: soft ambient blue glow, background only, doesn't touch existing content */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '-10%',
          left: '-6%',
          width: '360px',
          height: '360px',
          background: 'radial-gradient(circle at center, rgba(37,99,235,0.06) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '-10%',
          right: '-6%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle at center, rgba(37,99,235,0.05) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-6 sm:mb-8 text-center">
          {/* ADDED: eyebrow badge above heading */}
          {/* <div
            className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full"
            style={{
              backgroundColor: '#EDF5FF',
              border: '1px solid rgba(37,99,235,0.15)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#1D6FE0' }} />
            <span
              className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase"
              style={{ color: '#1D6FE0' }}
            >
              Worldwide Coverage
            </span>
          </div> */}

          <h2
            className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Explore by <span className="text-[#1D6FE0]">Destination</span>
          </h2>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 sm:gap-8 lg:gap-10 overflow-x-auto pb-6 pt-2 px-1
                     [-ms-overflow-style:none] [scrollbar-width:none]
                     [&::-webkit-scrollbar]:hidden
                     lg:flex-wrap lg:justify-center lg:overflow-visible"
        >
          {destinations.map((dest, i) => {
            const isActive = active === i

            return (
              <button
                key={dest.name}
                onClick={() => setActive(isActive ? null : i)}
                className="relative flex flex-col items-center shrink-0 w-[92px] sm:w-[104px] focus:outline-none group"
              >
                {/* ADDED: soft glow ring behind active badge only */}
                {isActive && (
                  <div
                    className="absolute pointer-events-none rounded-full"
                    style={{
                      top: '0px',
                      width: '76px',
                      height: '76px',
                      boxShadow: '0 0 0 6px rgba(29,111,224,0.10)',
                      zIndex: 0,
                    }}
                  />
                )}

                {/* circle badge with image - UNCHANGED */}
                <motion.div
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="relative flex items-center justify-center rounded-full overflow-hidden transition-all duration-300"
                  style={{
                    width: '76px',
                    height: '76px',
                    boxShadow: isActive
                      ? '0 8px 20px rgba(29,111,224,0.28)'
                      : '0 4px 12px rgba(29,111,224,0.10)',
                    border: isActive ? '2px solid #1D6FE0' : '2px solid transparent',
                  }}
                >
                  {/* Background Image - UNCHANGED */}
                  <div className="absolute inset-0">
                    <Image
                      src={dest.image}
                      alt={dest.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="76px"
                    />
                    {/* Overlay for better visibility - UNCHANGED */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: isActive
                          ? 'linear-gradient(135deg, rgba(29,111,224,0.2) 0%, rgba(29,111,224,0.05) 100%)'
                          : 'linear-gradient(135deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.05) 100%)',
                      }}
                    />

                    {/* ADDED: glass shine sweep on hover, doesn't affect layout */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.35) 50%, transparent 60%)',
                        transform: 'translateX(-100%)',
                        animation: 'none',
                      }}
                    />
                  </div>

                  {/* tooltip pill - UNCHANGED */}
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap
                                 bg-[#1E293B] text-white text-xs font-medium px-3 py-1.5 rounded-lg
                                 shadow-lg z-20"
                    >
                      {dest.name}
                      <div
                        className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#1E293B] rotate-45"
                      />
                    </motion.div>
                  )}
                </motion.div>

                {/* label + count - UNCHANGED */}
                <div className="mt-3 text-center w-full">
                  <p
                    className={`text-xs sm:text-[13px] font-semibold truncate ${
                      isActive ? 'text-[#1D6FE0]' : 'text-slate-800'
                    }`}
                    title={dest.name}
                  >
                    {dest.name}
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                    {dest.tours} tours
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="border-b border-slate-100 mt-2" />
    </section>
  )
}