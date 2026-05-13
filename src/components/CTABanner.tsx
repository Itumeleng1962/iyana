import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Play, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { STREAMING } from '../lib/music'

export default function CTABanner() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const navigate = useNavigate()

  return (
    <section ref={ref} className="relative overflow-hidden bg-espresso py-20">
      <div className="absolute -left-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-terracotta/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-br from-charcoal/80 via-espresso-light/60 to-charcoal/80 p-12 text-center backdrop-blur-xl md:p-16"
        >
          <div className="absolute inset-0 rounded-3xl" style={{ background: 'linear-gradient(135deg, rgba(212,175,55,0.08) 0%, transparent 50%, rgba(205,127,50,0.08) 100%)' }} />
          <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
          <div className="absolute left-6 top-6 h-8 w-8 border-l-2 border-t-2 border-gold/30 rounded-tl-lg" />
          <div className="absolute right-6 top-6 h-8 w-8 border-r-2 border-t-2 border-gold/30 rounded-tr-lg" />
          <div className="absolute bottom-6 left-6 h-8 w-8 border-b-2 border-l-2 border-gold/30 rounded-bl-lg" />
          <div className="absolute bottom-6 right-6 h-8 w-8 border-b-2 border-r-2 border-gold/30 rounded-br-lg" />

          <div className="relative">
            <span className="mb-4 inline-block font-sans text-sm font-medium uppercase tracking-[0.3em] text-gold/80">
              Let the Music Find You
            </span>
            <h2 className="mb-6 font-serif text-4xl font-bold leading-tight text-ivory md:text-5xl">
              Stream, share, <span className="text-gradient-gold">connect</span>
            </h2>
            <p className="mx-auto mb-10 max-w-xl font-serif text-lg leading-relaxed text-ivory-muted">
              Stream Iyana on your favourite platforms, share the music with someone who needs it,
              or get in touch for bookings and collaborations.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
              <motion.a
                href={STREAMING.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-full bg-gradient-to-r from-gold to-gold-dark px-10 py-4 font-sans text-sm font-semibold uppercase tracking-widest text-charcoal shadow-xl shadow-gold/25 transition-all hover:shadow-2xl hover:shadow-gold/40"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <Play className="h-5 w-5 fill-charcoal" />
                Stream Now
              </motion.a>

              <motion.button
                onClick={() => navigate('/contact')}
                className="group flex items-center gap-3 rounded-full border border-ivory/20 bg-ivory/5 px-10 py-4 font-sans text-sm font-semibold uppercase tracking-widest text-ivory backdrop-blur-sm transition-all hover:border-ivory/40 hover:bg-ivory/10"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Get in Touch
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
