import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import { useRef, useEffect } from 'react'
import { Music, Globe, Heart, Sparkles } from 'lucide-react'

const stats = [
  {
    icon: Music,
    value: 5,
    suffix: '+',
    label: 'Songs Released',
    sublabel: 'Healing through every note',
    color: 'text-gold',
    bg: 'from-gold/20 to-gold/5',
  },
  {
    icon: Globe,
    value: 15,
    suffix: '+',
    label: 'Countries Reached',
    sublabel: 'Across the African diaspora',
    color: 'text-terracotta',
    bg: 'from-terracotta/20 to-terracotta/5',
  },
  {
    icon: Heart,
    value: 10,
    suffix: '+',
    label: 'Years of Healing',
    sublabel: 'Ancestral medicine in music',
    color: 'text-gold',
    bg: 'from-gold/20 to-gold/5',
  },
  {
    icon: Sparkles,
    value: 1000,
    suffix: '+',
    label: 'Lives Touched',
    sublabel: 'A growing global community',
    color: 'text-terracotta',
    bg: 'from-terracotta/20 to-terracotta/5',
  },
]

function AnimatedCounter({
  value,
  suffix,
  color,
}: {
  value: number
  suffix: string
  color: string
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) =>
    v >= 1000 ? `${Math.round(v / 100) * 100}` : Math.round(v).toString()
  )

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 2,
        ease: 'easeOut',
      })
      return controls.stop
    }
  }, [isInView, value, count])

  return (
    <span ref={ref} className={`font-serif text-5xl font-bold ${color} lg:text-6xl`}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  )
}

export default function Stats() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })

  return (
    <section className="relative overflow-hidden bg-charcoal py-24 md:py-28">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-0 h-64 w-64 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-terracotta/5 blur-3xl" />
      </div>

      {/* Decorative line */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block font-sans text-sm font-medium uppercase tracking-[0.3em] text-gold/80">
            Impact
          </span>
          <h2 className="font-serif text-4xl font-bold text-ivory md:text-5xl">
            The <span className="text-gradient-gold">Reach</span> of Healing
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: 'easeOut' }}
              className="group relative"
            >
              <motion.div
                className="relative h-full overflow-hidden rounded-2xl border border-gold/10 bg-espresso/40 p-8 text-center backdrop-blur-sm transition-all duration-500 hover:border-gold/30"
                whileHover={{ y: -6, scale: 1.02 }}
              >
                {/* Hover background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.bg} opacity-0 transition-opacity duration-500 group-hover:opacity-100 rounded-2xl`}
                />

                {/* Icon */}
                <div className="relative mb-6 flex justify-center">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${stat.bg} border border-gold/10`}>
                    <stat.icon className={`h-7 w-7 ${stat.color}`} />
                  </div>
                </div>

                {/* Number */}
                <div className="relative mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} color={stat.color} />
                </div>

                {/* Label */}
                <p className="relative font-sans text-sm font-semibold uppercase tracking-wider text-ivory">
                  {stat.label}
                </p>
                <p className="relative mt-1 font-serif text-xs text-ivory-muted/70">
                  {stat.sublabel}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
    </section>
  )
}
