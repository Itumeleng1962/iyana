import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Quote } from 'lucide-react'

const testimonials = [
  {
    quote:
      "Iyana's music found me at my lowest. 'You Can Come Down Now' made me weep — I felt seen, held, and remembered. Her voice is truly a spiritual technology.",
    name: 'Amahle N.',
    role: 'Listener — Johannesburg, SA',
    avatar: 'A',
    color: 'from-gold/20 to-terracotta/10',
  },
  {
    quote:
      "Running Home gave our youth group an anthem. We played it every session for a month. The way she weaves history into melody is nothing short of extraordinary.",
    name: 'Kofi A.',
    role: 'Community Leader — Accra, Ghana',
    avatar: 'K',
    color: 'from-terracotta/20 to-gold/10',
  },
  {
    quote:
      "I discovered Iyana Africa through TikTok and I haven't stopped listening. Every song feels like it was written specifically for my healing journey as a Black woman.",
    name: 'Destiny M.',
    role: 'Listener — London, UK',
    avatar: 'D',
    color: 'from-gold/15 to-espresso/20',
  },
  {
    quote:
      "Her art is a bridge between worlds — the ancestral and the contemporary. Iyana Africa represents the absolute best of what African music can be.",
    name: 'Sipho D.',
    role: 'Music Journalist — Cape Town, SA',
    avatar: 'S',
    color: 'from-terracotta/15 to-gold/10',
  },
]

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: (typeof testimonials)[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: 'easeOut' }}
      className="group relative"
    >
      <motion.div
        className="relative h-full overflow-hidden rounded-2xl border border-gold/10 bg-charcoal/60 p-8 backdrop-blur-sm transition-all duration-500 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5"
        whileHover={{ y: -6 }}
      >
        {/* Background gradient on hover */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-0 transition-opacity duration-500 group-hover:opacity-100 rounded-2xl`}
        />

        {/* Quote icon */}
        <div className="relative mb-6 flex h-10 w-10 items-center justify-center rounded-full bg-gold/10">
          <Quote className="h-5 w-5 text-gold" />
        </div>

        {/* Quote text */}
        <p className="relative mb-8 font-serif text-base leading-relaxed text-ivory-muted">
          "{testimonial.quote}"
        </p>

        {/* Author */}
        <div className="relative flex items-center gap-4">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${testimonial.color} border border-gold/20 font-serif text-lg font-semibold text-gold`}
          >
            {testimonial.avatar}
          </div>
          <div>
            <p className="font-sans text-sm font-semibold text-ivory">
              {testimonial.name}
            </p>
            <p className="font-sans text-xs text-ivory-muted/70">
              {testimonial.role}
            </p>
          </div>
        </div>

        {/* Decorative corner glow */}
        <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
      </motion.div>
    </motion.div>
  )
}

export default function Testimonials() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })

  return (
    <section className="relative overflow-hidden bg-espresso-light py-24 md:py-32">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-1/3 h-96 w-96 rounded-full bg-gold/4 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-terracotta/4 blur-3xl" />
      </div>

      {/* Top border accent */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block font-sans text-sm font-medium uppercase tracking-[0.3em] text-gold/80">
            Voices
          </span>
          <h2 className="mb-6 font-serif text-4xl font-bold text-ivory md:text-5xl lg:text-6xl">
            Words from the{' '}
            <span className="text-gradient-gold">Community</span>
          </h2>
          <p className="mx-auto max-w-2xl font-serif text-lg leading-relaxed text-ivory-muted">
            From Johannesburg to London, Iyana Africa's music has touched
            hearts and healed wounds across the diaspora.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i} />
          ))}
        </div>
      </div>

      {/* Bottom border accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    </section>
  )
}
