import { Star, Clock, MapPin, Users, Check } from 'lucide-react'
import PremiumButton from '@/components/ui/PremiumButton'

interface PackageCardProps {
  packageData: {
    id: number
    name: string
    image: string
    price: string
    duration: string
    rating: number
    reviews: number
    type: string
    description: string
    included: string[]
  }
}

export default function PackageCard({ packageData }: PackageCardProps) {
  const { name, image, price, duration, rating, reviews, type, description, included } = packageData

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-luxury transition-all duration-300 hover:-translate-y-2">
      <div className="relative overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 bg-accent text-primary font-semibold px-3 py-1 rounded-full text-xs">
          {type}
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-full flex items-center gap-1 text-xs font-semibold">
          <Star className="w-4 h-4 text-accent fill-accent" />
          <span>{rating}</span>
          <span className="text-primary/60">({reviews})</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/80 via-primary/40 to-transparent p-4">
          <div className="text-white text-2xl font-bold">{price}</div>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-semibold mb-1 group-hover:text-accent transition-colors">
          {name}
        </h3>
        <p className="text-primary/60 text-sm mb-3">{description}</p>
        
        <div className="flex items-center gap-4 text-sm text-primary/60 mb-3">
          <span className="flex items-center gap-1">
            <Clock size={14} /> {duration}
          </span>
          <span className="flex items-center gap-1">
            <Users size={14} /> 2-4 People
          </span>
        </div>

        <div className="space-y-1.5 mb-4">
          {included.map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-xs text-primary/70">
              <Check className="w-3 h-3 text-accent" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <PremiumButton href={`/packages/${name.toLowerCase().replace(/ /g, '-')}`} variant="gold" size="sm" className="flex-1">
            View Details
          </PremiumButton>
          <PremiumButton variant="outline" size="sm" className="px-4">
            <span className="sr-only">Bookmark</span>
            <Star size={16} />
          </PremiumButton>
        </div>
      </div>
    </div>
  )
}