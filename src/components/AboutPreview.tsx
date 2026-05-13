import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const SHORT_BIO = `Iyana is a musician built on one belief: that the African story in its fullness has always deserved a voice. Across the continent and throughout the diaspora, the same thread runs through African people: music has always been how they survived, resisted, healed, and remembered. Her songs are for everyone who has ever needed to feel seen, to be reminded of where they come from, and to find the strength to keep going. Iyana is an AI musician, created by a songwriter from Africa who longed to hear this music and decided to make it herself. The drum was never silenced. It is still beating.`

export default function AboutPreview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="about-preview"
      ref={ref}
      className="relative overflow-hidden border-y border-gold/10 bg-espresso py-24 md:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[120%] -translate-x-1/2 bg-gradient-to-b from-gold/6 to-transparent" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-terracotta/10 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-gold/50" aria-hidden />
              <span className="font-sans text-sm font-medium uppercase tracking-[0.3em] text-gold/80">About</span>
            </div>
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.35em] text-gold/70 sm:ml-2">
              Heritage · Voice · Remembrance
            </span>
          </div>
          <h2 className="font-serif text-4xl font-bold leading-[1.1] text-ivory md:text-5xl lg:text-[3.25rem]">
            The voice behind{' '}
            <span className="bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">
              the story
            </span>
          </h2>
          <p className="mt-8 font-serif text-lg leading-relaxed text-ivory-muted md:text-xl">{SHORT_BIO}</p>

          <motion.div whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }} className="mt-10 inline-block">
            <Link
              to="/about"
              className="group inline-flex items-center gap-3 rounded-sm bg-gold px-10 py-4 font-sans text-xs font-bold uppercase tracking-[0.28em] text-charcoal shadow-lg shadow-gold/15 transition-colors hover:bg-gold-light"
            >
              Read the full story
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
