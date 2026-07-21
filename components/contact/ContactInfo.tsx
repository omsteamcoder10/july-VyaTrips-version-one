'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { MapPin, Phone } from 'lucide-react'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    details: [
      'Quickwave Technologies Pvt Ltd',
      '# 50, VRS Building, 7th Main, 6th Cross,',
      'Hongasandra Road, Garvebhavi Palya,',
      'Bengaluru, Karnataka - 560068, India',
    ],
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: ['+91 63604 99122'],
    link: 'tel:+916360499122',
  },
]

export default function ContactInfo() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      ref={sectionRef}
      className="relative pt-6 pb-14 sm:pt-8 sm:pb-16 md:pt-10 md:pb-20 lg:pt-12 lg:pb-24 overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 md:gap-8 max-w-3xl mx-auto">
          {contactInfo.map((info, index) => {
            const Icon = info.icon
            const content = (
              <div
                className="relative rounded-2xl p-7 sm:p-8 md:p-9 transition-all duration-500 h-full overflow-hidden flex flex-col
                  hover:-translate-y-2"
                style={{
                  backgroundColor: '#F0FDFA',
                  border: '1px solid #CCFBF1',
                  boxShadow: '0 4px 20px rgba(15,118,110,0.05)',
                }}
              >
                {/* Decorative corner circle */}
                <div
                  className="absolute -top-8 -right-8 w-28 h-28 rounded-full transition-all duration-500
                    group-hover:scale-125"
                  style={{ backgroundColor: 'rgba(15,118,110,0.06)' }}
                />

                <div
                  className="relative flex items-center justify-center w-14 h-14 rounded-2xl mb-5 transition-all duration-500
                    group-hover:scale-110"
                  style={{
                    backgroundColor: '#0F766E',
                    boxShadow: '0 8px 20px rgba(15,118,110,0.3)',
                  }}
                >
                  <Icon size={24} strokeWidth={1.75} style={{ color: '#FFFFFF' }} />
                </div>

                <span
                  className="relative text-[11px] font-semibold tracking-[0.15em] uppercase mb-2"
                  style={{ color: '#0F766E' }}
                >
                  {info.title}
                </span>

                <div className="relative space-y-0.5">
                  {info.details.map((detail, dIndex) => (
                    <p
                      key={dIndex}
                      className={`leading-relaxed ${
                        info.link
                          ? 'text-xl sm:text-2xl font-bold'
                          : dIndex === 0
                          ? 'text-sm sm:text-base font-semibold'
                          : 'text-sm'
                      }`}
                      style={{ color: info.link ? '#0F172A' : dIndex === 0 ? '#0F172A' : '#3F5D5A' }}
                    >
                      {detail}
                    </p>
                  ))}
                </div>

                {info.link && (
                  <span
                    className="relative mt-3 text-xs font-medium inline-flex items-center gap-1.5"
                    style={{ color: '#0F766E' }}
                  >
                    Tap to call
                  </span>
                )}
              </div>
            )

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                className="group"
              >
                {info.link ? (
                  <a href={info.link} className="block h-full">
                    {content}
                  </a>
                ) : (
                  content
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}