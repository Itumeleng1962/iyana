import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Play } from 'lucide-react'
import {
  FEATURED_YOUTUBE_VIDEO_ID,
  FEATURED_YOUTUBE_WATCH_URL,
  FEATURED_YOUTUBE_TITLE,
  STREAMING,
} from '../lib/music'

const YT_CHANNEL = STREAMING.youtube

export default function HomeVideo() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const embedSrc = FEATURED_YOUTUBE_VIDEO_ID
    ? `https://www.youtube-nocookie.com/embed/${FEATURED_YOUTUBE_VIDEO_ID}?rel=0`
    : null

  return (
    <section ref={ref} className="relative overflow-hidden border-t border-gold/10 bg-espresso py-20 md:py-28">
      <div className="pointer-events-none absolute -left-16 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-gold/8 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-10 text-center"
        >
          <span className="mb-3 inline-block font-sans text-sm font-medium uppercase tracking-[0.3em] text-gold/80">
            Latest Video
          </span>
          <h2 className="font-serif text-4xl font-bold text-ivory md:text-5xl">Watch & Feel</h2>
          {FEATURED_YOUTUBE_VIDEO_ID && FEATURED_YOUTUBE_TITLE && (
            <p className="mt-4 font-sans text-[11px] font-semibold uppercase tracking-[0.35em] text-gold/90">
              {FEATURED_YOUTUBE_TITLE}
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-gold/15 bg-charcoal shadow-2xl shadow-black/50"
        >
          {embedSrc ? (
            <div>
              <div className="aspect-video w-full">
                <iframe
                  title={`Iyana — ${FEATURED_YOUTUBE_TITLE || 'featured video'}`}
                  src={embedSrc}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gold/10 bg-charcoal/60 px-5 py-4 sm:px-6">
                <p className="font-serif text-sm text-ivory-muted">
                  Official music video ·{' '}
                  <a
                    href={FEATURED_YOUTUBE_WATCH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold underline-offset-4 transition-colors hover:text-gold-light hover:underline"
                  >
                    Open on YouTube
                  </a>
                </p>
              </div>
            </div>
          ) : (
            <a
              href={YT_CHANNEL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex aspect-video w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-charcoal via-espresso to-charcoal p-10 text-center transition-colors hover:from-espresso"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold ring-2 ring-gold/30 transition-transform group-hover:scale-105">
                <Play className="h-8 w-8 fill-gold" />
              </span>
              <div>
                <p className="font-serif text-xl font-semibold text-ivory">Videos on YouTube</p>
                <p className="mt-2 max-w-md font-serif text-sm text-ivory-muted">
                  Official performances and releases — follow the channel for the latest uploads.
                </p>
                <p className="mt-4 font-sans text-xs font-bold uppercase tracking-[0.25em] text-gold">
                  Open channel →
                </p>
              </div>
            </a>
          )}
        </motion.div>
      </div>
    </section>
  )
}
