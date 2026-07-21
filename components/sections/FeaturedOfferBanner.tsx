'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react'

type Offer = {
  category: string
  country: string
  title: string
  route: string[]
  duration: string
  date: string
  fromCity: string
  note: string
  image: string
}

const offers: Offer[] = [
  {
    category: 'Kashmir',
    country: 'India',
    title: 'Paradise Kashmir Gulmarg Pahalgam Sonmarg',
    route: ['Srinagar', 'Gulmarg', 'Pahalgam', 'Sonmarg', 'Srinagar'],
    duration: '6 Days',
    date: '15 Sep',
    fromCity: 'Ex-Chennai',
    note: 'Book your own flight tickets and join the tour directly at the first destination and leave from the last destination.',
    image: '/banner/1.jpg',
  },
  {
    category: 'Maldives',
    country: 'Maldives',
    title: 'Maldives Overwater Villa Island Escape',
    route: ['Male', 'North Male Atoll', 'South Ari Atoll'],
    duration: '5 Days',
    date: '20 Sep',
    fromCity: 'Ex-Chennai',
    note: 'Book your own flight tickets and join the tour directly at the first destination and leave from the last destination.',
    image: '/banner/2.jpg',
  },
  {
    category: 'Kerala',
    country: 'India',
    title: 'Munnar Alleppey Thekkady Backwater Bliss',
    route: ['Kochi', 'Munnar', 'Thekkady', 'Alleppey'],
    duration: '5 Days',
    date: '02 Oct',
    fromCity: 'Ex-Chennai',
    note: 'Book your own flight tickets and join the tour directly at the first destination and leave from the last destination.',
    image: '/banner/3.jpg',
  },
]

export default function FeaturedOfferBanner() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const next = useCallback(() => {
    setDirection(1)
    setIndex((i) => (i + 1) % offers.length)
  }, [])

  const prev = useCallback(() => {
    setDirection(-1)
    setIndex((i) => (i - 1 + offers.length) % offers.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  const offer = offers[index]

  return (
    <section className="relative w-full py-4 sm:py-6 md:py-8 lg:py-10 bg-white">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="relative w-full aspect-[16/9] sm:aspect-[16/7] md:aspect-[16/6] lg:aspect-[16/5] rounded-xl sm:rounded-2xl overflow-hidden shadow-lg sm:shadow-xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction >= 0 ? 60 : -60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction >= 0 ? -60 : 60 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              <Image
                src={offer.image}
                alt={offer.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

              <div className="relative h-full flex flex-col justify-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px-14 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-xl">
                <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                  <span className="w-[2px] sm:w-[3px] h-3 sm:h-4 bg-[#14B8A6] rounded-full" />
                  <span className="text-white text-[10px] sm:text-xs md:text-sm font-medium">
                    {offer.category}
                  </span>
                </div>

                <h2
                  className="text-[#14B8A6] font-extrabold leading-tight mb-2 sm:mb-3 text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {offer.title}
                </h2>

                {/* FIXED: Using `${city}-${i}` as unique key */}
                <p className="text-white/90 text-[10px] sm:text-[11px] md:text-xs font-medium mb-2 sm:mb-3 md:mb-4 flex flex-wrap items-center gap-x-1.5">
                  {offer.route.map((city, i) => (
                    <span key={`${city}-${i}`} className="flex items-center gap-1 sm:gap-1.5">
                      {city}
                      {i !== offer.route.length - 1 && (
                        <span className="w-0.5 h-0.5 sm:w-1 sm:h-1 rounded-full bg-white/50 inline-block" />
                      )}
                    </span>
                  ))}
                </p>

                <div className="flex items-center gap-1 sm:gap-1.5 mb-1.5 sm:mb-2">
                  <MapPin size={12} className="text-[#14B8A6] sm:w-3 sm:h-3 md:w-[14px] md:h-[14px]" />
                  <span className="text-white text-[11px] sm:text-xs md:text-sm font-semibold">{offer.country}</span>
                </div>

                <p className="text-white text-[10px] sm:text-xs md:text-sm font-semibold mb-2 sm:mb-2.5 md:mb-3">
                  {offer.duration} | {offer.date} | from {offer.fromCity}
                </p>

                <p className="text-white/70 text-[9px] sm:text-[10px] md:text-xs leading-relaxed mb-3 sm:mb-4 md:mb-5 max-w-xs sm:max-w-sm">
                  {offer.note}
                </p>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4">
                  <button
                    className="text-white font-semibold text-[11px] sm:text-xs md:text-sm px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 rounded-full transition-all duration-300 hover:-translate-y-0.5 active:scale-95 shadow-lg"
                    style={{
                      background: 'linear-gradient(135deg, #0F9B8E 0%, #14B8A6 100%)',
                      boxShadow: '0 8px 20px rgba(15,155,142,0.35)',
                    }}
                  >
                    Explore Packages →
                  </button>
                  <button className="text-white/80 hover:text-[#14B8A6] font-medium text-[11px] sm:text-xs md:text-sm transition-colors duration-300">
                    Contact Us
                  </button>
                </div>
                <p className="text-white/40 text-[8px] sm:text-[9px] md:text-[10px] mt-1.5 sm:mt-2 md:mt-3">*T&C Apply</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={prev}
            aria-label="Previous offer"
            className="absolute left-2 sm:left-3 md:left-4 lg:left-5 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center transition-all duration-300 z-10 hover:scale-110"
          >
            <ChevronLeft size={16} className="text-white sm:w-[18px] sm:h-[18px] md:w-[20px] md:h-[20px]" />
          </button>
          <button
            onClick={next}
            aria-label="Next offer"
            className="absolute right-2 sm:right-3 md:right-4 lg:right-5 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center transition-all duration-300 z-10 hover:scale-110"
          >
            <ChevronRight size={16} className="text-white sm:w-[18px] sm:h-[18px] md:w-[20px] md:h-[20px]" />
          </button>

          {/* Pagination Dots */}
          <div className="absolute bottom-2 sm:bottom-3 md:bottom-4 left-3 sm:left-4 md:left-5 lg:left-6 flex gap-1.5 sm:gap-2 z-10">
            {offers.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > index ? 1 : -1)
                  setIndex(i)
                }}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1 sm:h-1.5 rounded-full transition-all duration-300 ${
                  i === index 
                    ? 'w-6 sm:w-8 bg-[#14B8A6]' 
                    : 'w-3 sm:w-4 bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}