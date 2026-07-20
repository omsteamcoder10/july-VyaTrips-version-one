import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface ImageCardProps {
  image: string
  title: string
  subtitle?: string
  badge?: string
  href?: string
}

export default function ImageCard({ image, title, subtitle, badge, href = '#' }: ImageCardProps) {
  return (
    <Link href={href} className="group block">
      <div className="relative rounded-2xl overflow-hidden shadow-md hover:shadow-luxury transition-all duration-500">
        <img 
          src={image} 
          alt={title}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
        
        {badge && (
          <div className="absolute top-4 right-4 bg-accent text-primary font-semibold px-3 py-1 rounded-full text-xs">
            {badge}
          </div>
        )}
        
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-white text-xl font-semibold">{title}</h3>
          {subtitle && <p className="text-white/70 text-sm">{subtitle}</p>}
          <div className="flex items-center gap-2 text-accent mt-2 group-hover:gap-3 transition-all">
            <span className="text-sm font-medium">Explore</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  )
}