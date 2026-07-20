interface SectionTitleProps {
  subtitle: string
  title: string
  description?: string
  centered?: boolean
  className?: string
  light?: boolean
}

export default function SectionTitle({ 
  subtitle, 
  title, 
  description, 
  centered = true,
  className = '',
  light = false
}: SectionTitleProps) {
  return (
    <div className={`mb-16 sm:mb-20 ${centered ? 'text-center' : ''} ${className}`}>
      <span className={`inline-block font-medium text-xs tracking-[0.2em] uppercase mb-4 ${
        light ? 'text-white/60' : 'text-primary'
      }`}>
        {subtitle}
      </span>
      <h2 className={`font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight ${
        light ? 'text-white' : 'text-ink'
      }`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed ${
          light ? 'text-white/70' : 'text-ink-secondary'
        }`}>
          {description}
        </p>
      )}
      <div className={`w-16 h-1 rounded-full mx-auto mt-6 ${
        light ? 'bg-white/30' : 'gradient-green'
      }`}></div>
    </div>
  )
}