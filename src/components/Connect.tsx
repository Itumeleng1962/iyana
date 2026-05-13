import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Instagram, Youtube, Music, ExternalLink } from 'lucide-react'
import { STREAMING } from '../lib/music'

const socialLinks = [
  {
    name: 'Instagram',
    handle: '@iyana.africa',
    icon: Instagram,
    url: 'https://www.instagram.com/iyana.africa',
    color: 'from-pink-500/20 to-purple-500/20',
    hoverColor: 'hover:border-pink-500/50',
  },
  {
    name: 'TikTok',
    handle: '@iyana.africa',
    icon: () => (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
      </svg>
    ),
    url: 'https://www.tiktok.com/@iyana.africa',
    color: 'from-cyan-500/20 to-pink-500/20',
    hoverColor: 'hover:border-cyan-500/50',
  },
  {
    name: 'Facebook',
    handle: 'Iyana',
    icon: () => (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    url: 'https://www.facebook.com/IyanaAfrica',
    color: 'from-blue-500/20 to-indigo-500/20',
    hoverColor: 'hover:border-blue-500/50',
  },
  {
    name: 'YouTube',
    handle: 'Iyana',
    icon: Youtube,
    url: STREAMING.youtube,
    color: 'from-red-500/20 to-orange-500/20',
    hoverColor: 'hover:border-red-500/50',
  },
  {
    name: 'AudioMack',
    handle: 'Iyana',
    icon: Music,
    url: STREAMING.audiomack,
    color: 'from-orange-500/20 to-yellow-500/20',
    hoverColor: 'hover:border-orange-500/50',
  },
  {
    name: 'Linktree',
    handle: 'All Links',
    icon: ExternalLink,
    url: 'https://linktr.ee/Iyana_Africa',
    color: 'from-lime-500/20 to-green-500/20',
    hoverColor: 'hover:border-lime-500/50',
  },
]

function SocialCard({
  social,
  index,
}: {
  social: typeof socialLinks[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const IconComponent = social.icon

  return (
    <motion.a
      ref={ref}
      href={social.url}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className={`group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm transition-all duration-500 ${social.hoverColor}`}
      whileHover={{ y: -5, scale: 1.02 }}
    >
      {/* Background gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${social.color} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
      />

      <div className="relative flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted/50 text-ivory transition-all duration-300 group-hover:bg-gold/20 group-hover:text-gold">
          <IconComponent />
        </div>
        <div>
          <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-ivory transition-colors group-hover:text-gold">
            {social.name}
          </h3>
          <p className="font-serif text-sm text-muted-foreground">{social.handle}</p>
        </div>
      </div>

      {/* Glow effect */}
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
    </motion.a>
  )
}

export default function Connect() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })

  return (
    <section id="connect" className="relative bg-espresso py-24 md:py-32">
      {/* Background accents */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-terracotta/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block font-sans text-sm font-medium uppercase tracking-[0.3em] text-gold/80">
            Connect
          </span>
          <h2 className="mb-6 font-serif text-4xl font-bold text-ivory md:text-5xl lg:text-6xl">
            Join the <span className="text-gradient-gold">Journey</span>
          </h2>
          <p className="mx-auto max-w-2xl font-serif text-lg leading-relaxed text-ivory-muted">
            Follow along as Iyana continues to create music rooted in remembrance,
            restoration, and joy.
          </p>
        </motion.div>

        {/* Social Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {socialLinks.map((social, index) => (
            <SocialCard key={social.name} social={social} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
