'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  MapPin,
  Calendar,
  Users,
  Search,
  Clock,
  Wallet,
  ChevronDown,
  ChevronUp,
  Sparkle,
} from 'lucide-react'

const destinations = [
  'Goa', 'Kerala', 'Kashmir', 'Andaman',
  'Ooty', 'Manali', 'Leh Ladakh', 'Rajasthan',
  'Munnar', 'Kodaikanal',
]

const durations = ['3 Days', '5 Days', '7 Days', '10 Days', '12 Days']
const travellers = ['1 Adult', '2 Adults', 'Family', 'Group']
const budgets = ['₹10,000+', '₹20,000+', '₹30,000+', '₹50,000+', '₹1 Lakh+']

// Trust-badge ticker items — shown in the auto-scrolling strip at the bottom of the hero
const trustBadges = [
  'Best-in-Class Tour Managers',
  'Proudly Creating Holidays for Over 15 Years',
  'Safe, Seamless Travel for Every Age Group',
  'Fully Customizable Holiday Packages',
  'India\'s Favourite Travel Partner',
  '1,000+ Unique Travel Experiences',
]

export default function HeroSection() {
  const router = useRouter()
  const [bgImage, setBgImage] = useState('/hero/4.png')
  const [isFormOpen, setIsFormOpen] = useState(false)
  
  // ✅ FIX: Add state for randomDestination with fixed initial value
  const [randomDestination, setRandomDestination] = useState(destinations[0])

  // search form state
  const [destination, setDestination] = useState('')
  const [travelDate, setTravelDate] = useState('')
  const [duration, setDuration] = useState('')
  const [traveller, setTraveller] = useState('')
  const [budget, setBudget] = useState('')
  const [isDestinationOpen, setIsDestinationOpen] = useState(false)
  const [isDurationOpen, setIsDurationOpen] = useState(false)
  const [isTravellerOpen, setIsTravellerOpen] = useState(false)
  const [isBudgetOpen, setIsBudgetOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const updateBackground = () => {
      const width = window.innerWidth
      if (width >= 1024) {
        setBgImage('/hero/3.png')
      } else if (width >= 640) {
        setBgImage('/hero/2.png')
      } else {
        setBgImage('/hero/4.png')
      }
    }

    updateBackground()
    window.addEventListener('resize', updateBackground)
    return () => window.removeEventListener('resize', updateBackground)
  }, [])

  // ✅ NEW: Randomize destination only after client mount (hydration safe)
  useEffect(() => {
    setRandomDestination(destinations[Math.floor(Math.random() * destinations.length)])
  }, [])

  const handleSearch = () => {
    // Navigate to packages page with search params
    const params = new URLSearchParams()
    if (destination) params.append('destination', destination)
    if (travelDate) params.append('date', travelDate)
    if (duration) params.append('duration', duration)
    if (traveller) params.append('travellers', traveller)
    if (budget) params.append('budget', budget)
    
    router.push(`/packages${params.toString() ? `?${params.toString()}` : ''}`)
  }

  const handleQuickSearch = () => {
    // Quick search from mobile button
    if (searchQuery.trim()) {
      router.push(`/packages?destination=${encodeURIComponent(searchQuery.trim())}`)
    } else {
      router.push('/packages')
    }
  }

  const toggleForm = () => {
    setIsFormOpen(!isFormOpen)
  }

  // ❌ REMOVED: This line was causing hydration mismatch
  // const randomDestination = destinations[Math.floor(Math.random() * destinations.length)]

  return (
    <section className="relative overflow-hidden min-h-[90vh] xs:min-h-[85vh] sm:min-h-[80vh] md:min-h-[75vh] lg:min-h-[70vh] flex items-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-500"
        style={{ backgroundImage: `url('${bgImage}')` }}
      >
        <div className="absolute inset-0 bg-white/20 xs:bg-white/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/10 to-white/40 xs:from-white/40 xs:via-white/10 xs:to-white/50" />
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 xs:top-32 md:top-40 left-1/4 w-64 h-64 xs:w-80 xs:h-80 md:w-96 md:h-96 bg-primary/[0.04] rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-20 xs:bottom-32 md:bottom-40 right-1/4 w-64 h-64 xs:w-72 xs:h-72 md:w-80 md:h-80 bg-accent/[0.04] rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[300px] h-[300px] xs:w-[400px] xs:h-[400px] md:w-[500px] md:h-[500px] bg-secondary/[0.03] rounded-full blur-3xl animate-float-slow" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 xs:px-6 lg:px-6 xl:px-8 relative z-10 w-full">
        <div className="max-w-4xl mx-auto">
          {/* Heading */}
          <div className="font-playfair text-3xl xs:text-4xl sm:text-5xl md:text-[4rem] lg:text-6xl xl:text-7xl font-bold text-ink leading-[1.1] tracking-tight text-center mt-12 xs:mt-16 sm:mt-20 md:mt-24 lg:mt-28 xl:mt-32 drop-shadow-sm overflow-hidden py-2">
            <motion.div
              initial={{ opacity: 0, y: 40, skewY: 3 }}
              animate={{ opacity: 1, y: 0, skewY: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              Explore the
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="gradient-text block mt-1"
            >
              World
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40, skewY: -3 }}
              animate={{ opacity: 1, y: 0, skewY: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
              className="text-ink block mt-1"
            >
              with Luxury
            </motion.div>
          </div>

          {/* Paragraph */}
          <motion.p
            className="text-ink-secondary text-sm xs:text-base sm:text-lg md:text-xl lg:text-[1.2rem] text-center mt-4 xs:mt-5 sm:mt-6 md:mt-8 leading-relaxed max-w-2xl mx-auto px-2 xs:px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            Discover handcrafted tours, premium accommodations, and unforgettable experiences across the globe.
          </motion.p>

          {/* Search Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="relative mt-6 xs:mt-8 sm:mt-10 md:mt-12 lg:mt-14 xl:mt-16"
          >
            <div
              className="relative rounded-2xl sm:rounded-3xl p-4 xs:p-5 sm:p-6 md:p-8 lg:p-10 max-w-5xl mx-auto"
              style={{
                background: 'rgba(255,255,255,0.92)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.4)',
                boxShadow:
                  '0 20px 60px rgba(15,23,42,0.12), 0 8px 24px rgba(15,23,42,0.06), inset 0 1px 0 rgba(255,255,255,0.6)',
              }}
            >
              {/* Desktop Grid - 5 columns */}
              <div className="hidden lg:grid lg:grid-cols-5 gap-3 xl:gap-4">
                {/* Destination */}
                <div className="relative">
                  <label className="block text-[10px] xl:text-xs font-semibold mb-1.5 tracking-wide text-slate-500 uppercase">
                    Destination
                  </label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <button
                      onClick={() => setIsDestinationOpen(!isDestinationOpen)}
                      className="w-full pl-9 pr-8 py-2 xl:py-2.5 text-xs xl:text-sm rounded-xl text-left transition-all duration-200 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
                    >
                      <span className={destination ? 'text-slate-900' : 'text-slate-400'}>
                        {destination || `Search "${randomDestination}"`}
                      </span>
                      <ChevronDown
                        size={14}
                        className={`absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 transition-transform duration-200 ${
                          isDestinationOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isDestinationOpen && (
                      <div className="absolute top-full left-0 right-0 mt-1.5 rounded-xl py-2 max-h-48 overflow-y-auto z-50 bg-white border border-slate-200 shadow-xl">
                        {destinations.map((dest) => (
                          <button
                            key={dest}
                            onClick={() => {
                              setDestination(dest)
                              setIsDestinationOpen(false)
                            }}
                            className="w-full px-4 py-2 text-sm text-left text-slate-900 transition-colors duration-150 hover:bg-slate-50"
                          >
                            {dest}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Travel Date */}
                <div>
                  <label className="block text-[10px] xl:text-xs font-semibold mb-1.5 tracking-wide text-slate-500 uppercase">
                    Travel Date
                  </label>
                  <div className="relative">
                    <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 xl:py-2.5 text-xs xl:text-sm rounded-xl bg-slate-50 border border-slate-200 text-slate-900 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-400"
                    />
                  </div>
                </div>

                {/* Duration */}
                <div className="relative">
                  <label className="block text-[10px] xl:text-xs font-semibold mb-1.5 tracking-wide text-slate-500 uppercase">
                    Duration
                  </label>
                  <div className="relative">
                    <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <button
                      onClick={() => setIsDurationOpen(!isDurationOpen)}
                      className="w-full pl-9 pr-8 py-2 xl:py-2.5 text-xs xl:text-sm rounded-xl text-left transition-all duration-200 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
                    >
                      <span className={duration ? 'text-slate-900' : 'text-slate-400'}>
                        {duration || 'Select'}
                      </span>
                      <ChevronDown
                        size={14}
                        className={`absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 transition-transform duration-200 ${
                          isDurationOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isDurationOpen && (
                      <div className="absolute top-full left-0 right-0 mt-1.5 rounded-xl py-2 z-50 bg-white border border-slate-200 shadow-xl">
                        {durations.map((dur) => (
                          <button
                            key={dur}
                            onClick={() => {
                              setDuration(dur)
                              setIsDurationOpen(false)
                            }}
                            className="w-full px-4 py-2 text-sm text-left text-slate-900 transition-colors duration-150 hover:bg-slate-50"
                          >
                            {dur}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Travellers */}
                <div className="relative">
                  <label className="block text-[10px] xl:text-xs font-semibold mb-1.5 tracking-wide text-slate-500 uppercase">
                    Travellers
                  </label>
                  <div className="relative">
                    <Users size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <button
                      onClick={() => setIsTravellerOpen(!isTravellerOpen)}
                      className="w-full pl-9 pr-8 py-2 xl:py-2.5 text-xs xl:text-sm rounded-xl text-left transition-all duration-200 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
                    >
                      <span className={traveller ? 'text-slate-900' : 'text-slate-400'}>
                        {traveller || 'Select'}
                      </span>
                      <ChevronDown
                        size={14}
                        className={`absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 transition-transform duration-200 ${
                          isTravellerOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isTravellerOpen && (
                      <div className="absolute top-full left-0 right-0 mt-1.5 rounded-xl py-2 z-50 bg-white border border-slate-200 shadow-xl">
                        {travellers.map((trav) => (
                          <button
                            key={trav}
                            onClick={() => {
                              setTraveller(trav)
                              setIsTravellerOpen(false)
                            }}
                            className="w-full px-4 py-2 text-sm text-left text-slate-900 transition-colors duration-150 hover:bg-slate-50"
                          >
                            {trav}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Budget */}
                <div className="relative">
                  <label className="block text-[10px] xl:text-xs font-semibold mb-1.5 tracking-wide text-slate-500 uppercase">
                    Budget
                  </label>
                  <div className="relative">
                    <Wallet size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <button
                      onClick={() => setIsBudgetOpen(!isBudgetOpen)}
                      className="w-full pl-9 pr-8 py-2 xl:py-2.5 text-xs xl:text-sm rounded-xl text-left transition-all duration-200 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
                    >
                      <span className={budget ? 'text-slate-900' : 'text-slate-400'}>
                        {budget || 'Select'}
                      </span>
                      <ChevronDown
                        size={14}
                        className={`absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 transition-transform duration-200 ${
                          isBudgetOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isBudgetOpen && (
                      <div className="absolute top-full left-0 right-0 mt-1.5 rounded-xl py-2 z-50 bg-white border border-slate-200 shadow-xl">
                        {budgets.map((bud) => (
                          <button
                            key={bud}
                            onClick={() => {
                              setBudget(bud)
                              setIsBudgetOpen(false)
                            }}
                            className="w-full px-4 py-2 text-sm text-left text-slate-900 transition-colors duration-150 hover:bg-slate-50"
                          >
                            {bud}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Mobile/Tablet/Medium - Simple Search Box */}
              <div className="lg:hidden">
                <div className="relative">
                  <label className="block text-[10px] font-semibold mb-1.5 tracking-wide text-slate-500 uppercase">
                    Search Destination
                  </label>
                  <div className="relative flex items-center">
                    <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleQuickSearch()
                        }
                      }}
                      placeholder={`Search "${randomDestination}"`}
                      className="w-full pl-10 pr-12 py-3 text-sm rounded-xl bg-slate-50 border border-slate-200 text-slate-900 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-400"
                    />
                    <button
                      onClick={handleQuickSearch}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-all duration-200 hover:bg-teal-50"
                      style={{
                        background: 'linear-gradient(135deg, #1E88E5, #0F766E)',
                        color: 'white',
                      }}
                    >
                      <Search size={16} strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Desktop Search Button */}
              <div className="hidden lg:block mt-4 xl:mt-6">
                <motion.button
                  onClick={handleSearch}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full relative group overflow-hidden rounded-xl sm:rounded-2xl py-3 sm:py-3.5 md:py-4 px-6 text-white font-semibold text-sm sm:text-base transition-all duration-300"
                  style={{
                    background: 'linear-gradient(135deg, #1E88E5, #0F766E)',
                    boxShadow: '0 4px 16px rgba(30,136,229,0.25)',
                  }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <Search size={16} className="sm:w-[18px] sm:h-[18px]" strokeWidth={2} />
                    Search Tours
                  </span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Trust-badge auto-scroll ticker — blue & white, slow seamless loop */}
      <div
        className="absolute bottom-0 left-0 right-0 z-20 overflow-hidden py-3 xs:py-3.5"
        style={{
          background: 'linear-gradient(90deg, #0F766E 0%, #1E88E5 100%)',
          boxShadow: '0 -4px 20px rgba(15,23,42,0.15)',
        }}
      >
        <div className="hero-ticker-track flex items-center whitespace-nowrap will-change-transform">
          {/* Render the list twice back-to-back for a seamless infinite loop */}
          {[...trustBadges, ...trustBadges].map((badge, idx) => (
            <span
              key={idx}
              className="flex items-center gap-2 xs:gap-2.5 px-4 xs:px-5 sm:px-6"
            >
              <Sparkle
                size={14}
                className="text-white/90 shrink-0"
                fill="currentColor"
                strokeWidth={0}
              />
              <span className="text-white text-xs xs:text-sm font-medium tracking-wide">
                {badge}
              </span>
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        .hero-ticker-track {
          width: max-content;
          animation: hero-ticker-scroll 45s linear infinite;
        }
        .hero-ticker-track:hover {
          animation-play-state: paused;
        }
        @keyframes hero-ticker-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  )
}