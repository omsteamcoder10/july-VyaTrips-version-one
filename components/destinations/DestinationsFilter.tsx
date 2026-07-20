'use client'

import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { Search, Filter, ChevronDown } from 'lucide-react'

const regions = ['All', 'South India', 'North India', 'East India', 'West India', 'International']
const types = ['All', 'Beach', 'Mountain', 'Heritage', 'Adventure', 'Luxury']

export default function DestinationsFilter() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })
  const [selectedRegion, setSelectedRegion] = useState('All')
  const [selectedType, setSelectedType] = useState('All')
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  return (
    <section
      ref={sectionRef}
      className="relative pt-6 pb-6 sm:pt-8 sm:pb-8 md:pt-10 md:pb-10 lg:pt-12 lg:pb-12 overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-6"
        >
          {/* Search Bar */}
          <div className="w-full lg:flex-1 relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: '#94A3B8' }}
            />
            <input
              type="text"
              placeholder="Search destinations..."
              className="w-full pl-10 pr-4 py-2.5 sm:py-3 rounded-xl text-sm transition-all duration-200 focus:outline-none focus:ring-2"
              style={{
                backgroundColor: '#F8FAFC',
                border: '1px solid rgba(231,238,242,0.8)',
                color: '#0F172A',
              }}
            />
          </div>

          {/* Filter Button - Mobile */}
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
            style={{
              backgroundColor: '#EDF5FF',
              color: '#3B82F6',
              border: '1px solid rgba(59,130,246,0.15)',
            }}
          >
            <Filter size={16} />
            Filters
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${isFilterOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {/* Filters - Desktop */}
          <div className="hidden lg:flex items-center gap-4 flex-wrap">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-4 py-2.5 rounded-xl text-sm transition-all duration-200 focus:outline-none focus:ring-2"
              style={{
                backgroundColor: '#F8FAFC',
                border: '1px solid rgba(231,238,242,0.8)',
                color: '#0F172A',
              }}
            >
              {regions.map((region) => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>

            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2.5 rounded-xl text-sm transition-all duration-200 focus:outline-none focus:ring-2"
              style={{
                backgroundColor: '#F8FAFC',
                border: '1px solid rgba(231,238,242,0.8)',
                color: '#0F172A',
              }}
            >
              {types.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Mobile Filters - Expanded */}
        {isFilterOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden mt-4 space-y-3"
          >
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl text-sm transition-all duration-200 focus:outline-none focus:ring-2"
              style={{
                backgroundColor: '#F8FAFC',
                border: '1px solid rgba(231,238,242,0.8)',
                color: '#0F172A',
              }}
            >
              {regions.map((region) => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>

            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl text-sm transition-all duration-200 focus:outline-none focus:ring-2"
              style={{
                backgroundColor: '#F8FAFC',
                border: '1px solid rgba(231,238,242,0.8)',
                color: '#0F172A',
              }}
            >
              {types.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </motion.div>
        )}
      </div>
    </section>
  )
}