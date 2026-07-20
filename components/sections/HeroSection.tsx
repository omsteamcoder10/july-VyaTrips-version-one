'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Plane, MapPin, ArrowRight, Calendar, Users, Search, Star, Shield, Award, Compass, Sparkles, Globe } from 'lucide-react'
import PremiumButton from '@/components/ui/PremiumButton'
import Link from 'next/link'

export default function HeroSection() {
  const [bgImage, setBgImage] = useState('/hero/4.png')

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

  return (
    <section className="relative min-h-screen overflow-hidden pt-20 xs:pt-24 sm:pt-28 md:pt-[7rem] lg:pt-28 xl:pt-32 pb-12 xs:pb-16 sm:pb-20 md:pb-24 lg:pb-28">
      {/* Background Image - Responsive for all devices */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-500"
        style={{
          backgroundImage: `url('${bgImage}')`,
        }}
      >
        {/* Minimal overlay - just enough for text contrast, image stays clear */}
        <div className="absolute inset-0 bg-white/20 xs:bg-white/25"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/10 to-white/40 xs:from-white/40 xs:via-white/10 xs:to-white/50"></div>
      </div>

      {/* Soft animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 xs:top-32 md:top-40 left-1/4 w-64 h-64 xs:w-80 xs:h-80 md:w-96 md:h-96 bg-primary/[0.04] rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-20 xs:bottom-32 md:bottom-40 right-1/4 w-64 h-64 xs:w-72 xs:h-72 md:w-80 md:h-80 bg-accent/[0.04] rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[300px] h-[300px] xs:w-[400px] xs:h-[400px] md:w-[500px] md:h-[500px] bg-secondary/[0.03] rounded-full blur-3xl animate-float-slow"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 xs:px-6 lg:px-6 xl:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* 1. Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {/* <span className="inline-flex items-center gap-2 px-4 xs:px-5 py-1.5 xs:py-2 rounded-full bg-white/80 backdrop-blur-sm border border-border/60 shadow-card text-primary text-xs xs:text-sm font-medium">
              <Plane size={14} />
              Premium Travel Experiences
            </span> */}
          </motion.div>

          {/* 2. Heading */}
          <motion.h1 
            className="font-playfair text-4xl xs:text-5xl sm:text-6xl md:text-[4.5rem] lg:text-7xl xl:text-8xl font-bold text-ink leading-[1.1] tracking-tight text-center mt-4 xs:mt-6 drop-shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Explore the
            <span className="gradient-text block mt-1">
              World
            </span>
            <span className="text-ink block mt-1">
              with Luxury
            </span>
          </motion.h1>

          {/* 3. Paragraph */}
          <motion.p 
            className="text-ink-secondary text-base xs:text-lg sm:text-xl md:text-[1.2rem] lg:text-xl text-center mt-4 xs:mt-6 leading-relaxed max-w-2xl mx-auto px-2 xs:px-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Discover handcrafted tours, premium accommodations, and unforgettable experiences across the globe.
          </motion.p>

          {/* 4. Two CTA Buttons - Desktop width fixed, mobile/tablet unchanged */}
          <motion.div 
            className="flex flex-col xs:flex-row gap-3 xs:gap-4 mt-6 xs:mt-8 justify-center items-center px-4 xs:px-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <PremiumButton 
              href="/packages" 
              variant="primary" 
              size="lg" 
              className="w-full xs:w-auto lg:w-[320px] xl:w-[360px] shadow-glow text-sm xs:text-base"
            >
              Explore Packages
              <ArrowRight size={16} className="xs:w-[18px] xs:h-[18px]" />
            </PremiumButton>
            <PremiumButton 
              href="/contact" 
              variant="outline" 
              size="lg" 
              className="w-full xs:w-auto lg:w-[320px] xl:w-[360px] text-sm xs:text-base"
            >
              Contact Us
            </PremiumButton>
          </motion.div>
        </div>
      </div>
    </section>
  )
}