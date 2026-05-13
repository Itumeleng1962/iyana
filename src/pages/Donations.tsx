import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Heart, Music, Globe, Sparkles, Users, Mic2, BookOpen } from 'lucide-react'
import { useRef } from 'react'
import { STREAMING } from '../lib/music'
import InlineBackLink from '../components/InlineBackLink'
import PageHeroSplit from '../components/PageHeroSplit'
import { HERO_IMAGE_DONATIONS } from '../constants/media'

const KOFI_URL = 'https://ko-fi.com/iyanaworld'

const impacts = [
  { icon: Music, label: 'New Music', description: 'Fund recording sessions, production, and mastering.' },
  { icon: Globe, label: 'Global Reach', description: 'Expand distribution to reach more of the African diaspora worldwide.' },
  { icon: BookOpen, label: 'Education', description: 'Support community workshops and cultural education programmes.' },
  { icon: Users, label: 'Community', description: 'Build safe healing spaces for communities across South Africa.' },
  { icon: Mic2, label: 'Live Events', description: 'Bring live performances to audiences across Africa and the diaspora.' },
  { icon: Sparkles, label: 'Legacy', description: 'Preserve ancestral heritage through art for future generations.' },
]

function ImpactCard({ item, index }: { item: typeof impacts[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: 'easeOut' }}
      className="group relative"
    >
      <motion.div
        className="relative h-full overflow-hidden rounded-2xl border border-gold/10 bg-espresso/40 p-7 backdrop-blur-sm transition-all duration-500 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5"
        whileHover={{ y: -5 }}
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-gold/20 to-terracotta/10">
          <item.icon className="h-6 w-6 text-gold" />
        </div>
        <h3 className="relative mb-2 font-serif text-lg font-bold text-ivory transition-colors group-hover:text-gold">
          {item.label}
        </h3>
        <p className="relative font-serif text-sm leading-relaxed text-ivory-muted">{item.description}</p>
      </motion.div>
    </motion.div>
  )
}

export default function Donations() {
  return (
    <div className="relative min-h-screen bg-charcoal">
      <header className="border-b border-gold/10 bg-charcoal px-6 pt-28 pb-4 sm:px-10 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-7xl">
          <InlineBackLink />
        </div>
      </header>

      <PageHeroSplit
        eyebrow="Support the Music"
        title={
          <>
            Give to the <span className="text-gold">Journey</span>
          </>
        }
        subtitle="Every contribution — no matter the size — keeps the music alive. Your generosity funds new work and carries it to the diaspora."
        imageSrc={HERO_IMAGE_DONATIONS}
        imageAlt="Support Iyana"
        gradientStrength="strong"
      />

      <section className="border-b border-gold/10 bg-espresso py-8">
        <div className="mx-auto flex justify-center px-6">
          <a
            href={KOFI_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-terracotta to-terracotta/80 px-10 py-4 font-sans text-sm font-semibold uppercase tracking-widest text-ivory shadow-lg shadow-terracotta/25 transition-all hover:shadow-xl hover:shadow-terracotta/35"
          >
            <Heart className="h-4 w-4 fill-ivory/60" /> Donate Now
          </a>
        </div>
      </section>

      <section className="relative bg-espresso py-24">
        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-14 text-center"
          >
            <span className="mb-4 inline-block font-sans text-sm font-medium uppercase tracking-[0.3em] text-gold/80">
              Where It Goes
            </span>
            <h2 className="font-serif text-4xl font-bold text-ivory md:text-5xl">
              Your Donation <span className="text-gradient-gold">Powers</span>
            </h2>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {impacts.map((item, i) => (
              <ImpactCard key={item.label} item={item} index={i} />
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </section>

      <section className="relative bg-espresso py-20">
        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative text-center"
          >
            <div className="mb-6 flex justify-center">
              <span className="font-serif text-8xl leading-none text-gold/20">&ldquo;</span>
            </div>
            <p className="mx-auto max-w-3xl font-serif text-2xl font-medium leading-relaxed text-ivory md:text-3xl">
              Every donation is a seed planted in ancestral soil. What grows from it is healing — not just for one,
              but for <span className="text-gradient-gold">all of us</span>.
            </p>
            <footer className="mt-8">
              <span className="font-sans text-sm uppercase tracking-[0.3em] text-gold/70">- Iyana</span>
            </footer>
          </motion.blockquote>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </section>

      <section className="relative bg-charcoal py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-center"
          >
            <span className="mb-4 inline-block font-sans text-sm font-medium uppercase tracking-[0.3em] text-gold/80">
              Beyond Money
            </span>
            <h2 className="font-serif text-4xl font-bold text-ivory md:text-5xl">
              Other Ways to <span className="text-gradient-gold">Support</span>
            </h2>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                title: 'Stream the Music',
                description: 'Every stream counts. Listen on Spotify, Apple Music, or Audiomack and let the algorithm work.',
                cta: 'Stream Now',
                href: STREAMING.spotify,
                external: true,
              },
              {
                title: 'Share the Music',
                description: 'Share a song, a post, or this page with someone who needs it. Word of mouth is powerful.',
                cta: 'Open Music Links',
                href: STREAMING.appleMusic,
                external: true,
              },
              {
                title: 'Connect With Us',
                description: 'Partner, collaborate, or just reach out. Together we build the movement stronger.',
                cta: 'Get in Touch',
                href: '/contact',
                external: false,
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-gold/10 bg-espresso/40 p-8 backdrop-blur-sm transition-all duration-500 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/5"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <h3 className="relative mb-3 font-serif text-xl font-bold text-ivory">{card.title}</h3>
                <p className="relative mb-6 font-serif text-sm leading-relaxed text-ivory-muted">{card.description}</p>
                {card.external ? (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-widest text-gold transition-all hover:bg-gold/20"
                  >
                    {card.cta}
                  </a>
                ) : (
                  <Link
                    to={card.href}
                    className="relative inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-widest text-gold transition-all hover:bg-gold/20"
                  >
                    {card.cta}
                  </Link>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-espresso py-24">
        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-terracotta/5 via-transparent to-gold/5" />
        <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <div className="mb-6 flex justify-center">
              <motion.div
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-terracotta/30 to-gold/20 ring-1 ring-gold/30"
              >
                <Heart className="h-8 w-8 fill-terracotta/70 text-terracotta" />
              </motion.div>
            </div>
            <h2 className="mb-4 font-serif text-4xl font-bold text-ivory md:text-5xl">
              Thank You for <span className="text-gradient-gold">Believing</span>
            </h2>
            <p className="mb-10 font-serif text-lg leading-relaxed text-ivory-muted">
              Your support is a sacred act. The music you fund will touch lives you may never meet, in places you may
              never visit — and that is the beauty of giving.
            </p>
            <a
              href={KOFI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-terracotta to-terracotta/80 px-10 py-4 font-sans text-sm font-semibold uppercase tracking-widest text-ivory shadow-lg shadow-terracotta/25 transition-all hover:shadow-xl hover:shadow-terracotta/35"
            >
              <Heart className="h-4 w-4 fill-ivory/60" /> Make a Donation
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
