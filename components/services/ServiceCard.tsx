'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { 
  Plane, Hotel, FileText, Shield, Anchor, 
  Car, MapPin, FileBadge 
} from 'lucide-react'

interface ServiceCardProps {
  service: {
    id: number
    title: string
    icon: string
    description: string
    features: string[]
    color: string
  }
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const getIcon = (iconName: string) => {
    const icons: Record<string, any> = {
      Plane, Hotel, FileText, Shield, Anchor, Car, MapPin, FileBadge
    }
    const IconComponent = icons[iconName]
    return IconComponent ? <IconComponent className="w-8 h-8" /> : <MapPin className="w-8 h-8" />
  }

  return (
    <motion.div 
      className={`group bg-gradient-to-br ${service.color} p-6 rounded-2xl text-white shadow-lg hover:shadow-luxury transition-all duration-300 hover:-translate-y-2 cursor-pointer`}
      onClick={() => setIsExpanded(!isExpanded)}
      layout
    >
      <div className="flex items-start justify-between">
        <div className="opacity-80 group-hover:scale-110 transition-transform">
          {getIcon(service.icon)}
        </div>
        <button className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
          <ChevronDown 
            className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
          />
        </button>
      </div>

      <h3 className="text-xl font-semibold mt-4 mb-2">{service.title}</h3>
      <p className="text-white/80 text-sm">{service.description}</p>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-4 mt-4 border-t border-white/20">
              <h4 className="text-sm font-semibold mb-2">Features:</h4>
              <ul className="space-y-1.5">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-white/80">
                    <Check className="w-4 h-4 text-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}