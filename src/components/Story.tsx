import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Story() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="who-is-iyana" className="relative overflow-hidden bg-espresso py-24 md:py-32">
      {/* Background accents */}
      <div className="absolute left-0 top-1/4 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-terracotta/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div ref={ref} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative overflow-hidden">
              {/* Glow effect */}
              <div className="absolute -inset-3 bg-gradient-to-br from-gold/20 via-transparent to-gold-dark/10 opacity-60 blur-2xl" />
              {/* Corner frame accents */}
              <div className="absolute -left-3 -top-3 z-10 h-16 w-16 border-l border-t border-gold/40" />
              <div className="absolute -bottom-3 -right-3 z-10 h-16 w-16 border-b border-r border-gold/40" />
              <motion.img
                src="https://i.audiomack.com/iyanaafrica/48eb7a6f67.webp"
                alt="Iyana"
                className="relative aspect-[4/5] h-full w-full object-cover object-center"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.8 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
              {/* Decorative frame */}
              <div className="absolute -bottom-4 -right-4 h-full w-full border border-gold/25" />
            </div>

          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
          >
          <span className="mb-4 inline-flex items-center gap-4 font-sans text-xs font-bold uppercase tracking-[0.34em] text-gold">
              <span>Who is Iyana</span>
              <span className="h-px w-10 bg-gold/50" />
          </span>
            
            <h2 className="mb-8 font-sans text-4xl font-black leading-tight text-ivory md:text-6xl">
              Music,{' '}
              <span className="text-gradient-gold">heritage</span>, remembrance
            </h2>

            <div className="space-y-6 font-serif text-lg leading-relaxed text-ivory-muted">
              <p>
                Iyana is a musician whose work educates, heals, and instills pride in people of African
                descent. Her music is rooted in heritage, lived joy, and intention.
              </p>

              <p>
                Every song carries knowledge. Every rhythm carries remembrance. Through her art, Iyana
                creates spaces of sanctuary and strength—reminding us where we come from and what we are
                capable of becoming.
              </p>
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              {/* TikTok */}
              <motion.a
                href="https://www.tiktok.com/@iyana.africa"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-sm border border-gold/20 bg-charcoal px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-widest text-ivory-muted transition-all hover:border-gold hover:text-gold"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                aria-label="TikTok"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                </svg>
                TikTok
              </motion.a>

              {/* Instagram */}
              <motion.a
                href="https://www.instagram.com/iyana.africa"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-sm border border-gold/20 bg-charcoal px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-widest text-ivory-muted transition-all hover:border-gold hover:text-gold"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Instagram"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                Instagram
              </motion.a>

              {/* Facebook */}
              <motion.a
                href="https://www.facebook.com/IyanaAfrica"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-sm border border-gold/20 bg-charcoal px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-widest text-ivory-muted transition-all hover:border-gold hover:text-gold"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Facebook"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </motion.a>
            </motion.div>

            {/* About CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-8 flex items-center gap-6"
            >
              <motion.div
                className="group flex items-center gap-3 rounded-sm bg-gold px-8 py-4 font-sans text-xs font-bold uppercase tracking-[0.24em] text-charcoal transition-all hover:bg-gold-light"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link to="/about" className="flex items-center gap-3">
                  Read About Iyana
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
              <div className="h-px flex-1 bg-gradient-to-r from-gold/50 to-transparent" />
              <span className="font-serif text-2xl italic text-gold">Iyana</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
