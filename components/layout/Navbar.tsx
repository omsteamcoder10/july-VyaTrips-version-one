'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Plane } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Packages', href: '/packages' },
    { name: 'Destinations', href: '/destinations' },
    { name: 'Services', href: '/services' },
    { name: 'Contact', href: '/contact' },
  ]

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-card'
          : 'bg-white'
      }`}
    >
      <nav className="w-full px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo — icon badge + wordmark + tagline, premium travel-brand lockup */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <span
            className={`
              relative flex items-center justify-center
              w-11 h-11 rounded-2xl gradient-green
              shadow-md transition-all duration-300
              group-hover:shadow-glow group-hover:scale-105 group-hover:rotate-3
            `}
          >
            <Plane
              size={20}
              strokeWidth={2.5}
              className="text-white -rotate-45 transition-transform duration-300 group-hover:rotate-[-35deg]"
            />
          </span>

          <span className="flex flex-col leading-none">
            <span className="text-2xl font-extrabold tracking-wider font-serif italic gradient-text transition-transform duration-300 group-hover:scale-105">
              Vya<span className="not-italic font-sans">Trips</span>
            </span>
            <span className="mt-1 text-[9px] uppercase tracking-[0.25em] font-semibold text-ink/40">
              Travel &amp; Beyond
            </span>
          </span>
        </Link>

        {/* Desktop Nav with Refined Typography & Tracking */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className={`
                  relative inline-flex items-center justify-center
                  px-4 py-2
                  text-xs uppercase tracking-widest font-semibold text-ink/70
                  transition-all duration-300
                  hover:text-primary

                  before:absolute before:bottom-0 before:right-0
                  before:h-0 before:w-0
                  before:border-l-2 before:border-b-2
                  before:border-transparent
                  before:transition-all before:duration-300

                  after:absolute after:top-0 after:right-0
                  after:h-0 after:w-0
                  after:border-t-2 after:border-r-2
                  after:border-transparent
                  after:transition-all after:duration-300

                  hover:before:h-full hover:before:w-full
                  hover:after:h-full hover:after:w-full

                  hover:before:border-primary/40
                  hover:after:border-primary/40

                  ${isActive(link.href) ? 'text-primary font-bold' : ''}
                `}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Button with Enhanced Tracking */}
        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full gradient-green text-white px-7 py-3 text-xs uppercase tracking-widest font-bold transition-all duration-300 hover:shadow-glow hover:scale-105"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute left-0 right-0 top-full transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="bg-white shadow-card p-6 flex flex-col gap-1 w-full">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`
                text-ink/80 text-sm uppercase tracking-wider font-semibold py-3 border-b border-border/50 
                hover:text-primary transition-colors
                ${isActive(link.href) ? 'text-primary font-bold' : ''}
              `}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full gradient-green text-white px-6 py-3 text-xs uppercase tracking-widest font-bold mt-4 hover:shadow-glow transition-all"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  )
}