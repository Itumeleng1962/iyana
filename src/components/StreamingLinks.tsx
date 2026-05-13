import { motion } from 'framer-motion'
import { Music2 } from 'lucide-react'
import { streamingLinks } from '../lib/music'

export default function StreamingLinks({
  compact = false,
  prominent = false,
  /** Home now-playing bar: pill buttons + tight wrap */
  variant = 'default',
  className = '',
}: {
  compact?: boolean
  /** Larger, high-contrast pills for hero */
  prominent?: boolean
  variant?: 'default' | 'strip'
  className?: string
}) {
  const strip = compact && variant === 'strip'

  const links = streamingLinks.map((link) => (
    <motion.a
      key={link.key}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 font-sans font-semibold uppercase transition-all ${
        strip
          ? 'rounded-full border border-gold/25 bg-charcoal/80 px-4 py-2 text-[10px] tracking-widest text-ivory hover:border-gold/50 hover:text-gold'
          : compact
            ? 'text-[11px] tracking-[0.24em] text-gold/75 hover:text-gold'
            : prominent
              ? 'rounded-sm border border-gold/40 bg-gold px-6 py-3.5 text-xs tracking-[0.24em] text-charcoal shadow-lg shadow-gold/10 hover:bg-gold-light'
              : 'rounded-sm border border-gold/30 bg-gold px-5 py-3 text-xs tracking-[0.24em] text-charcoal hover:bg-gold-light'
      }`}
      whileHover={strip ? undefined : { y: -2, scale: 1.02 }}
      whileTap={strip ? undefined : { scale: 0.98 }}
    >
      {!compact && !prominent && <Music2 className="h-4 w-4" />}
      {link.name}
    </motion.a>
  ))

  if (strip) {
    return (
      <div className={`flex flex-col gap-2 self-stretch lg:items-end ${className}`.trim()}>
        <span className="font-sans text-[10px] font-bold uppercase tracking-[0.35em] text-ivory-muted/80">
          Stream on
        </span>
        <div className="flex flex-wrap gap-2 lg:justify-end">{links}</div>
      </div>
    )
  }

  return (
    <div
      className={`flex flex-wrap items-center ${
        compact
          ? 'gap-x-8 gap-y-3'
          : prominent
            ? 'gap-3'
            : 'justify-center gap-3 lg:justify-start'
      } ${className}`.trim()}
    >
      {compact && (
        <span className="font-sans text-[11px] uppercase tracking-[0.34em] text-ivory-muted/70">Stream on</span>
      )}
      {prominent && (
        <span className="w-full font-sans text-[11px] uppercase tracking-[0.34em] text-ivory-muted/80 md:w-auto md:pr-2">
          Listen everywhere
        </span>
      )}
      {links}
    </div>
  )
}
