import { motion } from 'framer-motion'
import { streamingLinks } from '../lib/music'

/** Recognised brand colours on hover */
const brandHover: Record<(typeof streamingLinks)[number]['key'], string> = {
  spotify:
    'hover:border-[#1DB954] hover:bg-[#1DB954]/20 hover:text-[#1DB954] focus-visible:ring-2 focus-visible:ring-[#1DB954]/50',
  apple:
    'hover:border-[#FA243C] hover:bg-[#FA243C]/18 hover:text-[#FA243C] focus-visible:ring-2 focus-visible:ring-[#FA243C]/50',
  youtube:
    'hover:border-[#FF0000] hover:bg-[#FF0000]/18 hover:text-[#FF0000] focus-visible:ring-2 focus-visible:ring-[#FF0000]/50',
  audiomack:
    'hover:border-[#FFA200] hover:bg-[#FFA200]/20 hover:text-[#FFA200] focus-visible:ring-2 focus-visible:ring-[#FFA200]/50',
}

export function PlatformIcon({ id, className = 'h-6 w-6' }: { id: string; className?: string }) {
  const common = `${className} shrink-0`
  switch (id) {
    case 'spotify':
      return (
        <svg className={common} viewBox="0 0 24 24" aria-hidden>
          <path
            fill="currentColor"
            d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-.54-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.02.6-1.14C15.96 13.32 19.8 13.8 23.04 15.96c.359.18.479.659.24 1.02zm1.44-3.3c-.301.42-.841.6-1.261.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.18-1.14-.66-.12-.48.18-1.02.66-1.14 4.32-1.26 9.54-.66 13.14 1.56.42.18.659.839.42 1.259zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"
          />
        </svg>
      )
    case 'apple':
      return (
        <svg className={common} viewBox="0 0 24 24" aria-hidden>
          <path
            fill="currentColor"
            d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.17 0-2.06-1.09-3.1-2.71-1.12-1.73-2.07-4.39-2.07-7.44 0-4.28 2.72-6.56 5.47-6.56 1.648 0 2.84.88 3.71.88.87 0 2.24-.97 3.81-.97.62 0 2.85.05 4.33 2.03-.11.07-2.59 1.52-2.59 4.54 0 3.6 3.23 4.91 3.36 4.96-.03.1-.52 1.76-1.73 3.51z"
          />
        </svg>
      )
    case 'youtube':
      return (
        <svg className={common} viewBox="0 0 24 24" aria-hidden>
          <path
            fill="currentColor"
            d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
          />
        </svg>
      )
    case 'audiomack':
      return (
        <svg className={common} viewBox="0 0 24 24" aria-hidden>
          <path
            fill="currentColor"
            d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.18l6.9 3.82v7.64L12 19.46l-6.9-3.82V8l6.9-3.82zM8.25 9.5v5L12 17l3.75-2.5v-5L12 7 8.25 9.5z"
          />
        </svg>
      )
    default:
      return null
  }
}

const baseBtn =
  'inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 text-white shadow-md shadow-black/20 outline-none transition-colors duration-200'

type Layout = 'horizontal' | 'vertical'
type Size = 'hero' | 'compact'

export default function PlatformStreamButtons({
  className = '',
  layout = 'horizontal',
  size = 'hero',
  linksOverride,
}: {
  className?: string
  layout?: Layout
  size?: Size
  linksOverride?: Array<{ key: 'spotify' | 'apple' | 'youtube' | 'audiomack'; name: string; href: string }>
}) {
  const sizeClass = size === 'hero' ? 'h-12 w-12 sm:h-14 sm:w-14' : 'h-11 w-11'
  const iconClass = size === 'hero' ? 'h-6 w-6' : 'h-5 w-5'
  const gap = layout === 'vertical' ? 'flex flex-col gap-2' : 'flex flex-wrap items-center gap-3 sm:gap-4'

  const linksToRender = linksOverride || streamingLinks

  return (
    <div className={`${gap} ${className}`.trim()}>
      {linksToRender.map((link, i) => (
        <motion.a
          key={link.key}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          title={link.name}
          aria-label={`${link.name} (opens in new tab)`}
          initial={layout === 'horizontal' ? { opacity: 0, y: 8 } : false}
          animate={layout === 'horizontal' ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.35, delay: 0.15 + i * 0.06 }}
          whileHover={{ y: -2, scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className={`${baseBtn} ${sizeClass} ${brandHover[link.key]}`}
        >
          <PlatformIcon id={link.key} className={iconClass} />
        </motion.a>
      ))}
    </div>
  )
}
