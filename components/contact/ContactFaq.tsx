'use client'

import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'How do I book a tour package?',
    answer: 'You can book a tour package by browsing our packages page, selecting your preferred destination, and filling out the booking form. Our team will contact you within 24 hours to confirm your booking.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit/debit cards, UPI, net banking, and bank transfers. All payments are processed through secure payment gateways.',
  },
  {
    question: 'Can I customize my tour package?',
    answer: 'Yes! We specialize in creating custom itineraries. Contact our travel experts with your preferences, and we\'ll design a personalized package just for you.',
  },
  {
    question: 'Is travel insurance included?',
    answer: 'Travel insurance is not automatically included but can be added to your package. We recommend travel insurance for all international trips for your safety and peace of mind.',
  },
  {
    question: 'How do I cancel or modify my booking?',
    answer: 'You can cancel or modify your booking by contacting our support team. Cancellation policies vary by package and are clearly mentioned during the booking process.',
  },
  {
    question: 'Do you offer group discounts?',
    answer: 'Yes, we offer special discounts for group bookings of 5 or more travelers. Contact our team for a customized group quote.',
  },
]

export default function ContactFaq() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section
      ref={sectionRef}
      className="relative pt-14 pb-14 sm:pt-16 sm:pb-16 md:pt-20 md:pb-20 lg:pt-24 lg:pb-24 overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: '#0F766E' }}
            />
            <span
              className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ color: '#0F766E' }}
            >
              FAQ
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight"
            style={{
              color: '#0F172A',
              fontFamily: "'Playfair Display', 'Georgia', serif",
            }}
          >
            Frequently Asked{' '}
            <span style={{ color: '#0F766E' }}>Questions</span>
          </motion.h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
            >
              <div
                className="rounded-xl overflow-hidden transition-all duration-300"
                style={{
                  backgroundColor: '#F8FAFC',
                  border: '1px solid rgba(231,238,242,0.6)',
                }}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left transition-all duration-300"
                >
                  <span
                    className="text-sm sm:text-base font-medium"
                    style={{ color: '#0F172A' }}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    style={{ color: '#94A3B8' }}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: '#64748B' }}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}