'use client'

import { Phone, Mail, MapPin } from 'lucide-react'
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaXTwitter,
} from 'react-icons/fa6'

export default function TopBar() {
  return (
    <div className="hidden lg:block bg-primary text-white/90 text-sm py-2 border-b border-white/10">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <a href="tel:6360499122" className="flex items-center gap-2 hover:text-accent transition-colors">
            <Phone size={14} />
            <span>+91 6360499122</span>
          </a>

          <a href="mailto:info@vyatrips.in" className="flex items-center gap-2 hover:text-accent transition-colors">
            <Mail size={14} />
            <span>info@vyatrips.in</span>
          </a>

          <span className="flex items-center gap-2 text-white/70">
            <MapPin size={14} />
            <span>Bengaluru, India</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a href="#"><FaFacebookF size={16} /></a>
          <a href="#"><FaXTwitter size={16} /></a>
          <a href="#"><FaInstagram size={16} /></a>
          <a href="#"><FaYoutube size={16} /></a>
        </div>
      </div>
    </div>
  )
}