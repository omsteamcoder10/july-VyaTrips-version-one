'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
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

export default function AboutStats() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-14 pb-14 sm:pt-16 sm:pb-16 md:pt-20 md:pb-20 lg:pt-24 lg:pb-24 overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                className="text-center"
              >
                <div
                  className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full mx-auto mb-4"
                  style={{
                    backgroundColor: '#EDF5FF',
                  }}
                >
                  <Icon size={24} strokeWidth={1.5} style={{ color: '#3B82F6' }} />
                </div>
                <div
                  className="text-2xl sm:text-3xl md:text-4xl font-bold"
                  style={{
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
                <div
                  className="text-xs sm:text-sm mt-1"
                  style={{ color: '#64748B' }}
                >
                  {stat.label}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}