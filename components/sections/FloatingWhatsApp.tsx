'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Phone, ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function FloatingWhatsApp() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-center gap-4">
      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            onClick={scrollToTop}
            initial={{ scale: 0, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 10 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="w-12 h-12 rounded-full bg-white shadow-luxury border border-border/60 flex items-center justify-center hover:scale-110 hover:shadow-glow transition-all duration-300 group"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5 text-primary group-hover:-translate-y-0.5 transition-transform" strokeWidth={2.5} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Call Button */}
      <motion.a
        href="tel:+916360499122"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.85, type: 'spring' }}
        className="w-14 h-14 rounded-full shadow-luxury flex items-center justify-center hover:scale-110 transition-all duration-300 group"
        style={{
          background: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
        }}
        aria-label="Call us"
      >
        <Phone className="w-6 h-6 text-white group-hover:scale-110 transition-transform" fill="white" strokeWidth={0} />
      </motion.a>

      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/916360499122"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        className="w-14 h-14 rounded-full bg-green-500 shadow-luxury flex items-center justify-center hover:scale-110 transition-all duration-300 group"
        aria-label="Chat on WhatsApp"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-8 h-8 text-white group-hover:scale-110 transition-transform"
          fill="currentColor"
        >
          <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.31.653 4.468 1.786 6.304L4 29l7.897-1.744A11.93 11.93 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.75c-1.89 0-3.65-.51-5.17-1.4l-.371-.22-4.686 1.035 1.02-4.573-.242-.386A9.71 9.71 0 0 1 6.25 15c0-5.385 4.372-9.75 9.754-9.75 5.383 0 9.746 4.365 9.746 9.75s-4.363 9.75-9.746 9.75Zm5.34-7.29c-.293-.147-1.735-.858-2.004-.956-.269-.098-.465-.147-.66.147-.196.293-.758.955-.929 1.152-.171.196-.343.22-.636.073-.293-.147-1.235-.455-2.352-1.452-.87-.776-1.458-1.735-1.629-2.028-.171-.293-.018-.451.129-.597.132-.132.293-.343.44-.514.146-.171.195-.293.293-.489.098-.196.049-.367-.024-.514-.073-.147-.66-1.59-.905-2.176-.238-.571-.48-.494-.66-.503l-.562-.01c-.196 0-.514.073-.783.367-.269.293-1.028 1.005-1.028 2.45 0 1.446 1.052 2.842 1.198 3.038.147.196 2.07 3.16 5.017 4.432.701.303 1.248.484 1.674.62.703.224 1.343.192 1.849.117.564-.084 1.735-.71 1.98-1.395.244-.685.244-1.273.171-1.395-.073-.122-.269-.196-.562-.343Z" />
        </svg>
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping"></span>
      </motion.a>
    </div>
  )
}