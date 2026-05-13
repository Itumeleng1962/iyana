import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { musicData } from '../lib/music'

export default function HomeDiscography() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const [latest, ...rest] = musicData

  return (
    <section id="discography" ref={ref} className="relative scroll-mt-28 overflow-hidden bg-charcoal py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-gold/6 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-gold/45" aria-hidden />
              <span className="font-sans text-sm font-medium uppercase tracking-[0.3em] text-gold/80">
                Discography
              </span>
            </div>
            <h2 className="font-serif text-4xl font-bold tracking-tight text-ivory md:text-5xl lg:text-[3.25rem]">
              Latest <span className="text-gradient-gold">Release</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            <Link
              to="/music"
              className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-light"
            >
              View All Music
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.05 }}
            className="overflow-hidden rounded-2xl border border-gold/15 bg-espresso/50"
          >
            <div className="grid gap-0 md:grid-cols-[240px_1fr]">
              <div className="w-full md:h-full border-b border-gold/15 md:border-b-0 md:border-r">
                <img src={latest.cover} alt="" className="h-auto w-full object-cover md:h-full" />
              </div>
              <div className="flex min-w-0 flex-col justify-center p-6 sm:p-8">
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.35em] text-gold/90">
                  Single — {new Date().getFullYear()}
                </p>
                <h3 className="mt-3 break-words font-serif text-[1.75rem] font-bold leading-[1.15] text-ivory sm:text-3xl md:text-4xl">
                  {latest.title}
                </h3>
                <p className="mt-2 font-sans text-xs font-semibold uppercase tracking-widest text-ivory-muted">
                  Heritage · Story · Soul
                </p>
                <p className="mt-5 font-serif text-base leading-relaxed text-ivory-muted line-clamp-4 md:line-clamp-none">
                  {latest.description}
                </p>
                <Link
                  to="/music"
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-sm bg-gold px-6 py-3 font-sans text-xs font-bold uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-gold-light"
                >
                  Open in Music
                </Link>
              </div>
            </div>
          </motion.article>

          <div className="space-y-3">
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.35em] text-ivory-muted/70">
              More releases
            </p>
            {rest.map((track, index) => (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, x: 16 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.06 * index }}
              >
                <Link
                  to="/music"
                  className="group flex items-center gap-4 rounded-xl border border-gold/10 bg-espresso/30 px-4 py-4 transition-colors hover:border-gold/25 hover:bg-espresso/60"
                >
                  <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-md border border-gold/15">
                    <img src={track.cover} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-serif text-lg font-semibold text-ivory group-hover:text-gold">
                      {track.title}
                    </p>
                    <p className="font-sans text-[10px] uppercase tracking-widest text-ivory-muted">
                      {new Date().getFullYear()} · Single
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-gold/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
