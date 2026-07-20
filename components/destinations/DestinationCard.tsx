import { Star, MapPin, Clock, Users } from 'lucide-react'
import PremiumButton from '@/components/ui/PremiumButton'

interface DestinationCardProps {
  destination: {
    id: number
    name: string
    country: string
    image: string
    price: string
    rating: number
    reviews: number
    continent: string
    type: string
    description: string
  }
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  const { name, country, image, price, rating, reviews, continent, type, description } = destination

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-luxury transition-all duration-300 hover:-translate-y-2">
      <div className="relative overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-accent text-primary font-semibold px-3 py-1 rounded-full text-xs">
            {type}
          </span>
          <span className="bg-white/90 backdrop-blur text-primary font-semibold px-3 py-1 rounded-full text-xs">
            {continent}
          </span>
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
        <div className="flex items-start justify-between mb-1">
          <h3 className="text-xl font-semibold group-hover:text-accent transition-colors">
            {name}
          </h3>
          <MapPin className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
        </div>
        <p className="text-primary/60 text-sm mb-2">{country}</p>
        <p className="text-primary/70 text-sm mb-4 line-clamp-2">{description}</p>
        
        <div className="flex items-center gap-4 text-sm text-primary/60 mb-4">
          <span className="flex items-center gap-1">
            <Clock size={14} /> 5-7 Days
          </span>
          <span className="flex items-center gap-1">
            <Users size={14} /> 2-4 People
          </span>
        </div>

        <div className="flex gap-2">
          <PremiumButton href={`/destinations/${name.toLowerCase().replace(/ /g, '-')}`} variant="gold" size="sm" className="flex-1">
            View Details
          </PremiumButton>
          <PremiumButton variant="outline" size="sm" className="px-4">
            <span className="sr-only">Save</span>
            <Star size={16} />
          </PremiumButton>
        </div>
      </div>
    </div>
  )
}