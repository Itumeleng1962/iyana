import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type PageHeroSplitProps = {
  eyebrow: string
  title: ReactNode
  subtitle?: string
  imageSrc: string
  imageAlt: string
  /** Show stronger blend from left into the image */
  gradientStrength?: 'default' | 'strong'
}

export default function PageHeroSplit({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  gradientStrength = 'default',
}: PageHeroSplitProps) {
  const gradient =
    gradientStrength === 'strong'
      ? 'from-charcoal via-charcoal/85 via-35% to-transparent to-72% lg:via-30% lg:to-65%'
      : 'from-charcoal via-charcoal/55 via-25% to-transparent to-70% lg:via-20% lg:to-60%'

  return (
    <section className="relative overflow-hidden bg-charcoal">
      <div className="mx-auto grid min-h-[min(520px,70svh)] max-w-[1920px] lg:grid-cols-2 lg:min-h-[420px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 flex flex-col justify-center px-6 py-12 lg:py-16 lg:pl-12 lg:pr-10 xl:pl-16"
        >
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 shrink-0 bg-gold/90" aria-hidden />
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.42em] text-gold">{eyebrow}</span>
          </div>
          <div className="font-sans text-4xl font-black leading-[1.08] tracking-tight text-white md:text-5xl lg:text-[3.15rem]">
            {title}
          </div>
          {subtitle && (
            <p className="mt-6 max-w-lg font-serif text-lg leading-relaxed text-white/92 md:text-xl">{subtitle}</p>
          )}
        </motion.div>

        <div className="relative min-h-[340px] sm:min-h-[400px] lg:min-h-0">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="absolute inset-0 h-full w-full object-cover object-[center_22%]"
            loading="eager"
            fetchPriority="high"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${gradient}`} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/25 lg:to-transparent" />
        </div>
      </div>
    </section>
  )
}
