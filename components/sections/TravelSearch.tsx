'use client'

import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  Search, 
  MapPin, 
  Calendar, 
  Clock, 
  Users, 
  Wallet, 
  ChevronDown,
  Plane,
  Star
} from 'lucide-react'

const destinations = [
  'Goa', 'Kerala', 'Kashmir', 'Andaman', 
  'Ooty', 'Manali', 'Leh Ladakh', 'Rajasthan', 
  'Munnar', 'Kodaikanal'
]

const durations = ['3 Days', '5 Days', '7 Days', '10 Days', '12 Days']
const travellers = ['1 Adult', '2 Adults', 'Family', 'Group']
const budgets = ['₹10,000+', '₹20,000+', '₹30,000+', '₹50,000+', '₹1 Lakh+']

export default function TravelSearch() {
  const router = useRouter()
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })
  
  const [destination, setDestination] = useState('')
  const [travelDate, setTravelDate] = useState('')
  const [duration, setDuration] = useState('')
  const [traveller, setTraveller] = useState('')
  const [budget, setBudget] = useState('')
  const [isDestinationOpen, setIsDestinationOpen] = useState(false)
  const [isDurationOpen, setIsDurationOpen] = useState(false)
  const [isTravellerOpen, setIsTravellerOpen] = useState(false)
  const [isBudgetOpen, setIsBudgetOpen] = useState(false)

  const handleSearch = () => {
    router.push('/packages')
  }

  return (
    <section
      ref={sectionRef}
      className="relative pt-8 pb-0 sm:pt-10 sm:pb-2 md:pt-12 md:pb-4 lg:pt-14 lg:pb-6 overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle at center, rgba(59,130,246,0.06) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-5xl mx-auto"
        >
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center mb-8 sm:mb-10 md:mb-12"
          >
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight"
              style={{
                color: '#0F172A',
                fontFamily: "'Playfair Display', 'Georgia', serif",
              }}
            >
              Find Your Perfect{' '}
              <span style={{ color: '#0F766E' }}>Getaway</span>
            </h2>
            <p
              className="text-sm sm:text-base text-gray-500 mt-2"
              style={{ color: '#64748B' }}
            >
              Search and book your dream vacation in seconds
            </p>
          </motion.div>

          {/* Main Search Card */}
          <div
            className="relative rounded-3xl sm:rounded-[32px] p-6 sm:p-8 md:p-10 transition-all duration-500"
            style={{
              background: 'rgba(255,255,255,0.85)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.3)',
              boxShadow: '0 20px 60px rgba(15,23,42,0.08), 0 8px 24px rgba(15,23,42,0.04), inset 0 1px 0 rgba(255,255,255,0.6)',
            }}
          >
            {/* Subtle gradient border glow */}
            <div
              className="absolute -inset-[1px] rounded-[32px] pointer-events-none"
              style={{
                background: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(15,118,110,0.1), transparent)',
                borderRadius: '32px',
                mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                maskComposite: 'exclude',
                WebkitMaskComposite: 'xor',
                padding: '1px',
              }}
            />

            {/* Floating light particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[32px]">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: 2 + Math.random() * 4,
                    height: 2 + Math.random() * 4,
                    left: Math.random() * 100 + '%',
                    top: Math.random() * 100 + '%',
                    background: 'radial-gradient(circle, rgba(59,130,246,0.3), rgba(15,118,110,0.1))',
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.2, 0.6, 0.2],
                  }}
                  transition={{
                    duration: 5 + Math.random() * 10,
                    repeat: Infinity,
                    delay: Math.random() * 5,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>

            {/* Search Form */}
            <div className="relative z-10">
              {/* Desktop Layout - Grid */}
              <div className="hidden md:grid md:grid-cols-5 gap-4">
                {/* Destination */}
                <div className="relative">
                  <label className="block text-xs font-semibold mb-1.5 tracking-wide" style={{ color: '#64748B' }}>
                    Destination
                  </label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#94A3B8' }} />
                    <button
                      onClick={() => setIsDestinationOpen(!isDestinationOpen)}
                      className="w-full pl-9 pr-8 py-2.5 text-sm rounded-xl text-left transition-all duration-200"
                      style={{
                        backgroundColor: '#F8FAFC',
                        border: '1px solid rgba(231,238,242,0.8)',
                        color: destination ? '#0F172A' : '#94A3B8',
                      }}
                    >
                      {destination || 'Where to?'}
                      <ChevronDown 
                        size={14} 
                        className={`absolute right-2.5 top-1/2 -translate-y-1/2 transition-transform duration-200 ${isDestinationOpen ? 'rotate-180' : ''}`}
                        style={{ color: '#94A3B8' }}
                      />
                    </button>
                    {isDestinationOpen && (
                      <div
                        className="absolute top-full left-0 right-0 mt-1.5 rounded-xl py-2 max-h-48 overflow-y-auto z-50"
                        style={{
                          backgroundColor: '#FFFFFF',
                          border: '1px solid rgba(231,238,242,0.8)',
                          boxShadow: '0 12px 40px rgba(15,23,42,0.1)',
                        }}
                      >
                        {destinations.map((dest) => (
                          <button
                            key={dest}
                            onClick={() => {
                              setDestination(dest)
                              setIsDestinationOpen(false)
                            }}
                            className="w-full px-4 py-2 text-sm text-left transition-colors duration-150 hover:bg-[#F8FAFC]"
                            style={{ color: '#0F172A' }}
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
                  <label className="block text-xs font-semibold mb-1.5 tracking-wide" style={{ color: '#64748B' }}>
                    Travel Date
                  </label>
                  <div className="relative">
                    <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#94A3B8' }} />
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl transition-all duration-200 focus:outline-none focus:ring-2"
                      style={{
                        backgroundColor: '#F8FAFC',
                        border: '1px solid rgba(231,238,242,0.8)',
                        color: '#0F172A',
                      }}
                    />
                  </div>
                </div>

                {/* Duration */}
                <div className="relative">
                  <label className="block text-xs font-semibold mb-1.5 tracking-wide" style={{ color: '#64748B' }}>
                    Duration
                  </label>
                  <div className="relative">
                    <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#94A3B8' }} />
                    <button
                      onClick={() => setIsDurationOpen(!isDurationOpen)}
                      className="w-full pl-9 pr-8 py-2.5 text-sm rounded-xl text-left transition-all duration-200"
                      style={{
                        backgroundColor: '#F8FAFC',
                        border: '1px solid rgba(231,238,242,0.8)',
                        color: duration ? '#0F172A' : '#94A3B8',
                      }}
                    >
                      {duration || 'Select'}
                      <ChevronDown 
                        size={14} 
                        className={`absolute right-2.5 top-1/2 -translate-y-1/2 transition-transform duration-200 ${isDurationOpen ? 'rotate-180' : ''}`}
                        style={{ color: '#94A3B8' }}
                      />
                    </button>
                    {isDurationOpen && (
                      <div
                        className="absolute top-full left-0 right-0 mt-1.5 rounded-xl py-2 z-50"
                        style={{
                          backgroundColor: '#FFFFFF',
                          border: '1px solid rgba(231,238,242,0.8)',
                          boxShadow: '0 12px 40px rgba(15,23,42,0.1)',
                        }}
                      >
                        {durations.map((dur) => (
                          <button
                            key={dur}
                            onClick={() => {
                              setDuration(dur)
                              setIsDurationOpen(false)
                            }}
                            className="w-full px-4 py-2 text-sm text-left transition-colors duration-150 hover:bg-[#F8FAFC]"
                            style={{ color: '#0F172A' }}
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
                  <label className="block text-xs font-semibold mb-1.5 tracking-wide" style={{ color: '#64748B' }}>
                    Travellers
                  </label>
                  <div className="relative">
                    <Users size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#94A3B8' }} />
                    <button
                      onClick={() => setIsTravellerOpen(!isTravellerOpen)}
                      className="w-full pl-9 pr-8 py-2.5 text-sm rounded-xl text-left transition-all duration-200"
                      style={{
                        backgroundColor: '#F8FAFC',
                        border: '1px solid rgba(231,238,242,0.8)',
                        color: traveller ? '#0F172A' : '#94A3B8',
                      }}
                    >
                      {traveller || 'Select'}
                      <ChevronDown 
                        size={14} 
                        className={`absolute right-2.5 top-1/2 -translate-y-1/2 transition-transform duration-200 ${isTravellerOpen ? 'rotate-180' : ''}`}
                        style={{ color: '#94A3B8' }}
                      />
                    </button>
                    {isTravellerOpen && (
                      <div
                        className="absolute top-full left-0 right-0 mt-1.5 rounded-xl py-2 z-50"
                        style={{
                          backgroundColor: '#FFFFFF',
                          border: '1px solid rgba(231,238,242,0.8)',
                          boxShadow: '0 12px 40px rgba(15,23,42,0.1)',
                        }}
                      >
                        {travellers.map((trav) => (
                          <button
                            key={trav}
                            onClick={() => {
                              setTraveller(trav)
                              setIsTravellerOpen(false)
                            }}
                            className="w-full px-4 py-2 text-sm text-left transition-colors duration-150 hover:bg-[#F8FAFC]"
                            style={{ color: '#0F172A' }}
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
                  <label className="block text-xs font-semibold mb-1.5 tracking-wide" style={{ color: '#64748B' }}>
                    Budget
                  </label>
                  <div className="relative">
                    <Wallet size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#94A3B8' }} />
                    <button
                      onClick={() => setIsBudgetOpen(!isBudgetOpen)}
                      className="w-full pl-9 pr-8 py-2.5 text-sm rounded-xl text-left transition-all duration-200"
                      style={{
                        backgroundColor: '#F8FAFC',
                        border: '1px solid rgba(231,238,242,0.8)',
                        color: budget ? '#0F172A' : '#94A3B8',
                      }}
                    >
                      {budget || 'Select'}
                      <ChevronDown 
                        size={14} 
                        className={`absolute right-2.5 top-1/2 -translate-y-1/2 transition-transform duration-200 ${isBudgetOpen ? 'rotate-180' : ''}`}
                        style={{ color: '#94A3B8' }}
                      />
                    </button>
                    {isBudgetOpen && (
                      <div
                        className="absolute top-full left-0 right-0 mt-1.5 rounded-xl py-2 z-50"
                        style={{
                          backgroundColor: '#FFFFFF',
                          border: '1px solid rgba(231,238,242,0.8)',
                          boxShadow: '0 12px 40px rgba(15,23,42,0.1)',
                        }}
                      >
                        {budgets.map((bud) => (
                          <button
                            key={bud}
                            onClick={() => {
                              setBudget(bud)
                              setIsBudgetOpen(false)
                            }}
                            className="w-full px-4 py-2 text-sm text-left transition-colors duration-150 hover:bg-[#F8FAFC]"
                            style={{ color: '#0F172A' }}
                          >
                            {bud}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Mobile/Tablet Layout - Stacked */}
              <div className="md:hidden space-y-3">
                {/* Row 1: Destination */}
                <div className="relative">
                  <label className="block text-xs font-semibold mb-1 tracking-wide" style={{ color: '#64748B' }}>
                    Destination
                  </label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#94A3B8' }} />
                    <button
                      onClick={() => setIsDestinationOpen(!isDestinationOpen)}
                      className="w-full pl-9 pr-8 py-2.5 text-sm rounded-xl text-left transition-all duration-200"
                      style={{
                        backgroundColor: '#F8FAFC',
                        border: '1px solid rgba(231,238,242,0.8)',
                        color: destination ? '#0F172A' : '#94A3B8',
                      }}
                    >
                      {destination || 'Where to?'}
                      <ChevronDown 
                        size={14} 
                        className={`absolute right-2.5 top-1/2 -translate-y-1/2 transition-transform duration-200 ${isDestinationOpen ? 'rotate-180' : ''}`}
                        style={{ color: '#94A3B8' }}
                      />
                    </button>
                    {isDestinationOpen && (
                      <div
                        className="absolute top-full left-0 right-0 mt-1 rounded-xl py-2 max-h-48 overflow-y-auto z-50"
                        style={{
                          backgroundColor: '#FFFFFF',
                          border: '1px solid rgba(231,238,242,0.8)',
                          boxShadow: '0 12px 40px rgba(15,23,42,0.1)',
                        }}
                      >
                        {destinations.map((dest) => (
                          <button
                            key={dest}
                            onClick={() => {
                              setDestination(dest)
                              setIsDestinationOpen(false)
                            }}
                            className="w-full px-4 py-2 text-sm text-left transition-colors duration-150 hover:bg-[#F8FAFC]"
                            style={{ color: '#0F172A' }}
                          >
                            {dest}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Row 2: Travel Date */}
                <div>
                  <label className="block text-xs font-semibold mb-1 tracking-wide" style={{ color: '#64748B' }}>
                    Travel Date
                  </label>
                  <div className="relative">
                    <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#94A3B8' }} />
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl transition-all duration-200 focus:outline-none focus:ring-2"
                      style={{
                        backgroundColor: '#F8FAFC',
                        border: '1px solid rgba(231,238,242,0.8)',
                        color: '#0F172A',
                      }}
                    />
                  </div>
                </div>

                {/* Row 3: Duration & Travellers (2 cols on tablet) */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative">
                    <label className="block text-xs font-semibold mb-1 tracking-wide" style={{ color: '#64748B' }}>
                      Duration
                    </label>
                    <div className="relative">
                      <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#94A3B8' }} />
                      <button
                        onClick={() => setIsDurationOpen(!isDurationOpen)}
                        className="w-full pl-9 pr-8 py-2.5 text-sm rounded-xl text-left transition-all duration-200"
                        style={{
                          backgroundColor: '#F8FAFC',
                          border: '1px solid rgba(231,238,242,0.8)',
                          color: duration ? '#0F172A' : '#94A3B8',
                        }}
                      >
                        {duration || 'Select'}
                        <ChevronDown 
                          size={14} 
                          className={`absolute right-2.5 top-1/2 -translate-y-1/2 transition-transform duration-200 ${isDurationOpen ? 'rotate-180' : ''}`}
                          style={{ color: '#94A3B8' }}
                        />
                      </button>
                      {isDurationOpen && (
                        <div
                          className="absolute top-full left-0 right-0 mt-1 rounded-xl py-2 z-50"
                          style={{
                            backgroundColor: '#FFFFFF',
                            border: '1px solid rgba(231,238,242,0.8)',
                            boxShadow: '0 12px 40px rgba(15,23,42,0.1)',
                          }}
                        >
                          {durations.map((dur) => (
                            <button
                              key={dur}
                              onClick={() => {
                                setDuration(dur)
                                setIsDurationOpen(false)
                              }}
                              className="w-full px-4 py-2 text-sm text-left transition-colors duration-150 hover:bg-[#F8FAFC]"
                              style={{ color: '#0F172A' }}
                            >
                              {dur}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="relative">
                    <label className="block text-xs font-semibold mb-1 tracking-wide" style={{ color: '#64748B' }}>
                      Travellers
                    </label>
                    <div className="relative">
                      <Users size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#94A3B8' }} />
                      <button
                        onClick={() => setIsTravellerOpen(!isTravellerOpen)}
                        className="w-full pl-9 pr-8 py-2.5 text-sm rounded-xl text-left transition-all duration-200"
                        style={{
                          backgroundColor: '#F8FAFC',
                          border: '1px solid rgba(231,238,242,0.8)',
                          color: traveller ? '#0F172A' : '#94A3B8',
                        }}
                      >
                        {traveller || 'Select'}
                        <ChevronDown 
                          size={14} 
                          className={`absolute right-2.5 top-1/2 -translate-y-1/2 transition-transform duration-200 ${isTravellerOpen ? 'rotate-180' : ''}`}
                          style={{ color: '#94A3B8' }}
                        />
                      </button>
                      {isTravellerOpen && (
                        <div
                          className="absolute top-full left-0 right-0 mt-1 rounded-xl py-2 z-50"
                          style={{
                            backgroundColor: '#FFFFFF',
                            border: '1px solid rgba(231,238,242,0.8)',
                            boxShadow: '0 12px 40px rgba(15,23,42,0.1)',
                          }}
                        >
                          {travellers.map((trav) => (
                            <button
                              key={trav}
                              onClick={() => {
                                setTraveller(trav)
                                setIsTravellerOpen(false)
                              }}
                              className="w-full px-4 py-2 text-sm text-left transition-colors duration-150 hover:bg-[#F8FAFC]"
                              style={{ color: '#0F172A' }}
                            >
                              {trav}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Row 4: Budget */}
                <div className="relative">
                  <label className="block text-xs font-semibold mb-1 tracking-wide" style={{ color: '#64748B' }}>
                    Budget
                  </label>
                  <div className="relative">
                    <Wallet size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#94A3B8' }} />
                    <button
                      onClick={() => setIsBudgetOpen(!isBudgetOpen)}
                      className="w-full pl-9 pr-8 py-2.5 text-sm rounded-xl text-left transition-all duration-200"
                      style={{
                        backgroundColor: '#F8FAFC',
                        border: '1px solid rgba(231,238,242,0.8)',
                        color: budget ? '#0F172A' : '#94A3B8',
                      }}
                    >
                      {budget || 'Select'}
                      <ChevronDown 
                        size={14} 
                        className={`absolute right-2.5 top-1/2 -translate-y-1/2 transition-transform duration-200 ${isBudgetOpen ? 'rotate-180' : ''}`}
                        style={{ color: '#94A3B8' }}
                      />
                    </button>
                    {isBudgetOpen && (
                      <div
                        className="absolute top-full left-0 right-0 mt-1 rounded-xl py-2 z-50"
                        style={{
                          backgroundColor: '#FFFFFF',
                          border: '1px solid rgba(231,238,242,0.8)',
                          boxShadow: '0 12px 40px rgba(15,23,42,0.1)',
                        }}
                      >
                        {budgets.map((bud) => (
                          <button
                            key={bud}
                            onClick={() => {
                              setBudget(bud)
                              setIsBudgetOpen(false)
                            }}
                            className="w-full px-4 py-2 text-sm text-left transition-colors duration-150 hover:bg-[#F8FAFC]"
                            style={{ color: '#0F172A' }}
                          >
                            {bud}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Search Button - Full Width */}
              <div className="mt-5 md:mt-6">
                <motion.button
                  onClick={handleSearch}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full relative group overflow-hidden rounded-2xl py-3.5 md:py-4 px-6 text-white font-semibold text-sm md:text-base transition-all duration-300"
                  style={{
                    background: 'linear-gradient(135deg, #1E88E5, #0F766E)',
                    boxShadow: '0 4px 16px rgba(30,136,229,0.25)',
                  }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <Search size={18} strokeWidth={2} />
                    Search Tours
                  </span>
                  <motion.div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(135deg, #1565C0, #0D5E56)',
                      opacity: 0,
                    }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div
                    className="absolute -inset-1 rounded-2xl"
                    style={{
                      background: 'radial-gradient(circle at center, rgba(255,255,255,0.2), transparent 70%)',
                      opacity: 0,
                    }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}