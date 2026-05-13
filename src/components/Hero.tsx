import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'
import { HERO_IMAGE_HOME } from '../constants/media'
import StreamingIconLinks from './StreamingIconLinks'

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-charcoal pt-20 lg:pt-0">
      <div className="relative mx-auto flex min-h-[calc(100dvh-5rem)] max-w-[1920px] flex-col lg:min-h-screen lg:flex-row">
        {/* Left: copy + CTAs */}
        <div className="relative z-20 flex w-full shrink-0 flex-col justify-center px-6 py-14 sm:px-10 lg:w-[46%] lg:max-w-2xl lg:py-0 lg:pl-12 xl:pl-16">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="pt-12 lg:pt-24"
          >
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-10 shrink-0 bg-gold" aria-hidden />
              <span className="font-sans text-[11px] font-bold uppercase tracking-[0.42em] text-gold">
                Music · Heritage · Remembrance
              </span>
            </div>

            <h1 className="mb-8 font-sans text-[2.65rem] font-black leading-[0.98] tracking-tight text-white sm:text-6xl sm:leading-[0.98] lg:text-7xl lg:leading-[0.96] xl:text-8xl">
              <span className="block">Where Heritage</span>
              <span className="block">Meets The</span>
              <span className="block max-w-[10ch] text-gold lg:max-w-none">Heart</span>
            </h1>

            <p className="mb-10 max-w-md font-serif text-lg leading-relaxed text-white/95 sm:text-xl">
              Every song carries knowledge. Every rhythm carries remembrance — music that heals, teaches, and
              instills pride.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/music"
                  className="inline-flex items-center justify-center gap-3 rounded-none bg-gold px-10 py-[1.05rem] font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-charcoal shadow-lg shadow-black/30 transition-colors hover:bg-gold-light"
                >
                  <Play className="h-4 w-4 fill-charcoal text-charcoal" />
                  Discover More
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center rounded-none border border-white/40 bg-transparent px-10 py-[1.05rem] font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-white transition-colors hover:border-white/65 hover:bg-white/5"
                >
                  Our Story
                </Link>
              </motion.div>
            </div>

            <div className="mt-10 border-t border-white/15 pt-8">
              <p className="mb-4 font-sans text-[10px] font-bold uppercase tracking-[0.38em] text-white/70">
                Listen everywhere
              </p>
              <StreamingIconLinks />
            </div>
          </motion.div>
        </div>

        {/* Right: portrait — blends left into charcoal */}
        <div className="relative min-h-[52vh] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:w-[56%] lg:min-h-full">
          <img
            src={HERO_IMAGE_HOME}
            alt="Iyana"
            className="absolute inset-0 h-full w-full object-cover object-[center_24%]"
            loading="eager"
            decoding="async"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 via-[25%] to-transparent to-[60%]"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal to-transparent lg:h-36" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-charcoal/60 to-transparent lg:hidden" />
        </div>
      </div>
    </section>
  )
}
