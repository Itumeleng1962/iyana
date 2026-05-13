import { motion } from 'framer-motion'
import StreamingLinks from './StreamingLinks'
import { musicData } from '../lib/music'

const featured = musicData[0]

export default function NowPlayingStrip() {
  return (
    <section className="border-y border-gold/15 bg-espresso/90">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-5">
          <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-gold/20 bg-charcoal shadow-lg shadow-black/40 sm:h-24 sm:w-24">
            <img src={featured.cover} alt="" className="h-full w-full object-cover" />
          </div>
          <div className="min-w-0">
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.35em] text-gold/80">Now Playing</p>
            <p className="truncate font-serif text-xl font-semibold text-ivory sm:text-2xl">{featured.title}</p>
            <p className="font-sans text-sm text-ivory-muted">Iyana</p>
            <div className="mt-3 h-1 w-full max-w-xs overflow-hidden rounded-full bg-charcoal">
              <motion.div
                className="h-full w-[42%] rounded-full bg-gold/85"
                initial={{ width: '38%' }}
                animate={{ width: ['38%', '44%', '38%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:items-end">
          <StreamingLinks compact variant="strip" />
        </div>
      </div>
    </section>
  )
}
