import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Globe, Mail, MapPin } from 'lucide-react'

const details = [
  {
    label: 'Email',
    value: 'iyana@wintramedia.com',
    href: 'mailto:iyana@wintramedia.com',
    icon: Mail,
  },
  {
    label: 'Website',
    value: 'iyanaworld.com',
    href: 'https://iyanaworld.com',
    icon: Globe,
    external: true,
  },
  {
    label: 'Based',
    value: 'Africa',
    icon: MapPin,
  },
]

export default function HomeConnect() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="connect" ref={ref} className="relative overflow-hidden border-t border-gold/10 bg-charcoal py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-64 w-64 translate-x-1/4 rounded-full bg-gold/5 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <span className="mb-3 inline-block font-sans text-sm font-medium uppercase tracking-[0.3em] text-gold/80">
            Get In Touch
          </span>
          <h2 className="font-serif text-4xl font-bold tracking-tight text-ivory md:text-5xl lg:text-6xl">
            Let&apos;s <span className="text-gradient-gold">Connect</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-serif text-lg leading-relaxed text-ivory-muted">
            For bookings, press, collaborations, or to share how the music found you — reach out any time.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="space-y-6"
          >
            {details.map((row) => (
              <div
                key={row.label}
                className="flex gap-4 rounded-2xl border border-gold/10 bg-espresso/40 p-6 backdrop-blur-sm"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gold/10">
                  <row.icon className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-gold/75">{row.label}</p>
                  {row.href ? (
                    <a
                      href={row.href}
                      {...('external' in row && row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="mt-1 block font-serif text-xl font-semibold text-ivory transition-colors hover:text-gold"
                    >
                      {row.value}
                    </a>
                  ) : (
                    <p className="mt-1 font-serif text-xl font-semibold text-ivory">{row.value}</p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="flex flex-col justify-center rounded-3xl border border-gold/15 bg-espresso/50 p-10 backdrop-blur-sm md:p-12"
          >
            <p className="font-serif text-xl leading-relaxed text-ivory">
              Prefer the full form? Send a detailed message — bookings, media, and general enquiries welcome.
            </p>
            <Link
              to="/contact"
              className="mt-10 inline-flex w-fit items-center justify-center rounded-sm bg-gold px-10 py-4 font-sans text-xs font-bold uppercase tracking-[0.24em] text-charcoal transition-colors hover:bg-gold-light"
            >
              Send a message
            </Link>
            <p className="mt-6 font-sans text-xs text-ivory-muted/70">
              Independent artist — responses typically within 48 hours.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
