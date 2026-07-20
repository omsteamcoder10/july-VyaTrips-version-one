'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    details: ['123, MG Road, Bengaluru,', 'Karnataka 560001, India'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: ['+91 98765 43210', '+91 98765 43211'],
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: ['info@vyatrips.com', 'support@vyatrips.com'],
  },
  {
    icon: Clock,
    title: 'Working Hours',
    details: ['Mon - Sat: 9:00 AM - 8:00 PM', 'Sunday: Closed'],
  },
]

export default function ContactInfo() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-14 pb-14 sm:pt-16 sm:pb-16 md:pt-20 md:pb-20 lg:pt-24 lg:pb-24 overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8">
          {contactInfo.map((info, index) => {
            const Icon = info.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                className="group"
              >
                <div
                  className="relative rounded-2xl p-6 sm:p-8 transition-all duration-500 h-full
                    hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
                  style={{
                    backgroundColor: '#F8FAFC',
                    border: '1px solid rgba(231,238,242,0.6)',
                  }}
                >
                  <div
                    className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full mb-4 transition-all duration-300
                      group-hover:scale-110"
                    style={{
                      backgroundColor: '#EDF5FF',
                    }}
                  >
                    <Icon size={22} strokeWidth={1.5} style={{ color: '#3B82F6' }} />
                  </div>

                  <h3
                    className="text-base sm:text-lg font-bold mb-2"
                    style={{ color: '#0F172A' }}
                  >
                    {info.title}
                  </h3>

                  {info.details.map((detail, dIndex) => (
                    <p
                      key={dIndex}
                      className="text-sm leading-relaxed"
                      style={{ color: '#64748B' }}
                    >
                      {detail}
                    </p>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}