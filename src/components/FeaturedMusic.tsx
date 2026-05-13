import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronDown, Play } from 'lucide-react'
import { useRef, useState, useMemo } from 'react'
import { musicData, STREAMING, streamingLinks } from '../lib/music'
import PlatformStreamButtons from './PlatformStreamButtons'
import StreamingLinks from './StreamingLinks'

const PREVIEW_MAX = 200

function descriptionPreview(text: string): string {
  if (text.length <= PREVIEW_MAX) return text
  const slice = text.slice(0, PREVIEW_MAX)
  const lastSpace = slice.lastIndexOf(' ')
  return (lastSpace > 120 ? slice.slice(0, lastSpace) : slice).trimEnd() + '…'
}

function MusicRow({ track, index }: { track: (typeof musicData)[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [showPlayer, setShowPlayer] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const { preview, needsReadMore } = useMemo(() => {
    const p = descriptionPreview(track.description)
    return {
      preview: p,
      needsReadMore: p !== track.description,
    }
  }, [track.description])

  const trackLinks: Array<{ key: 'spotify' | 'apple' | 'youtube' | 'audiomack'; name: string; href: string }> = useMemo(() => {
    return [
      { key: 'spotify', name: 'Spotify', href: track.spotify || STREAMING.spotify },
      { key: 'apple', name: 'Apple Music', href: track.appleMusic || STREAMING.appleMusic },
      { key: 'youtube', name: 'YouTube', href: track.youtubeWatch || STREAMING.youtube },
      { key: 'audiomack', name: 'Audiomack', href: track.audiomack || STREAMING.audiomack },
    ]
  }, [track])

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.08 }}
      className="border border-gold/15 bg-card p-5 text-ivory md:p-7"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
        <div className="relative mx-auto w-full max-w-[320px] shrink-0 overflow-hidden rounded-xl bg-blush lg:mx-0 lg:h-[200px] lg:w-[200px] lg:max-w-none">
          {showPlayer ? (
            <iframe
              src={track.embedUrl}
              width="100%"
              height="100%"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="absolute inset-0"
              title={`Play ${track.title}`}
            />
          ) : (
            <>
              <img src={track.cover} alt="" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => setShowPlayer(true)}
                className="absolute inset-0 flex items-center justify-center bg-charcoal/20 opacity-0 transition-opacity hover:opacity-100"
                aria-label={`Play ${track.title}`}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-charcoal shadow-lg">
                  <Play className="h-6 w-6 fill-charcoal" />
                </span>
              </button>
            </>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="mb-2 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-gold">Iyana</p>
          <h3 className="break-words font-serif text-2xl font-semibold tracking-tight text-ivory md:text-3xl">{track.title}</h3>

          <div className="relative mt-4">
            <AnimatePresence mode="wait" initial={false}>
              {!expanded ? (
                <motion.div
                  key="collapsed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="relative"
                >
                  <p className="font-serif text-base leading-relaxed text-ivory-muted md:text-[1.05rem]">
                    {needsReadMore ? preview : track.description}
                  </p>
                  {needsReadMore ? (
                    <div
                      className="pointer-events-none absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-card via-card/90 to-transparent"
                      aria-hidden
                    />
                  ) : null}
                </motion.div>
              ) : (
                <motion.div
                  key="expanded"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-serif text-base leading-relaxed text-ivory-muted md:text-[1.05rem]">
                    {track.description}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {needsReadMore ? (
              <motion.button
                type="button"
                layout
                onClick={() => setExpanded((e) => !e)}
                className="group mt-4 inline-flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-gold"
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.97 }}
                aria-expanded={expanded}
              >
                <span className="relative">
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                  {expanded ? 'Show less' : 'Read more'}
                </span>
                <motion.span
                  animate={{ rotate: expanded ? 180 : 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  className="inline-flex"
                >
                  <ChevronDown className="h-4 w-4" aria-hidden />
                </motion.span>
              </motion.button>
            ) : null}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-gold/10 pt-6">
            <button
              type="button"
              onClick={() => setShowPlayer(true)}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-5 py-3 font-sans text-xs font-bold uppercase tracking-wider text-charcoal hover:bg-gold-light"
            >
              <Play className="h-4 w-4 fill-charcoal" />
              Play
            </button>
            <span className="hidden h-8 w-px bg-gold/20 sm:block" aria-hidden />
            <PlatformStreamButtons layout="horizontal" size="compact" className="sm:pl-1" linksOverride={trackLinks} />
          </div>
        </div>
      </div>
    </motion.article>
  )
}

function FeaturedMusicHeader() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })
  return (
    <motion.div
      ref={headerRef}
      initial={{ opacity: 0, y: 24 }}
      animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
      className="mb-12 text-center"
    >
      <span className="mb-4 inline-block font-sans text-sm font-medium uppercase tracking-[0.3em] text-gold/80">
        Discography
      </span>
      <h1 className="mb-5 font-sans text-5xl font-black text-ivory md:text-6xl">
        The <span className="text-gradient-gold">Collection</span>
      </h1>
      <p className="mx-auto mb-4 max-w-3xl font-serif text-sm leading-relaxed text-ivory-muted/90 md:text-base">
        Songs are listed newest first; the earliest releases appear toward the bottom. Each entry includes the full
        story behind the track.
      </p>
      <p className="mx-auto mb-7 max-w-2xl font-serif text-lg leading-relaxed text-ivory-muted">
        A simple, spacious library for every song, with room to grow as new releases are added.
      </p>
      <StreamingLinks compact />
    </motion.div>
  )
}

export default function FeaturedMusic({ hideHeader = false }: { hideHeader?: boolean }) {
  return (
    <section id="music" className="relative bg-espresso py-16 md:py-24">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {!hideHeader && <FeaturedMusicHeader />}

        <div className="space-y-6 md:space-y-8">
          {musicData.map((track, index) => (
            <MusicRow key={track.id} track={track} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
