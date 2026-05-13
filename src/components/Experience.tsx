import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Heart, Sparkles, BookOpen, Smile, TreeDeciduous } from 'lucide-react'

const experiences = [
  {
    icon: TreeDeciduous,
    title: 'Rooted',
    description: 'Heritage, soil, ancestry, matriarchy — the foundation of everything.',
  },
  {
    icon: Heart,
    title: 'Healing',
    description: 'Sanctuary, breath, restoration — music as medicine for the soul.',
  },
  {
    icon: Sparkles,
    title: 'Quietly Powerful',
    description: 'Not loud, not cold — warm, certain and undeniably strong.',
  },
  {
    icon: BookOpen,
    title: 'Educational',
    description: 'Every song carries knowledge and ancestral wisdom.',
  },
  {
    icon: Smile,
    title: 'Joyful',
    description: 'Lived, embodied, not performed — authentic celebration of life.',
  },
]

function ExperienceCard({
  experience,
  index,
}: {
  experience: typeof experiences[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: 'easeOut' }}
      className="group relative"
    >
      <motion.div
        className="glass relative h-full overflow-hidden rounded-2xl p-8 transition-all duration-500 hover:shadow-lg hover:shadow-gold/10"
        whileHover={{ y: -5 }}
      >
        {/* Icon */}
        <motion.div
          className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-gold/20 to-terracotta/10"
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ duration: 0.3 }}
        >
          <experience.icon className="h-7 w-7 text-gold" />
        </motion.div>

        {/* Content */}
        <h3 className="mb-3 font-serif text-xl font-semibold text-ivory transition-colors group-hover:text-gold">
          {experience.title}
        </h3>
        <p className="font-serif text-sm leading-relaxed text-ivory-muted">
          {experience.description}
        </p>

        {/* Hover glow effect */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/5 via-transparent to-terracotta/5" />
        </div>

        {/* Corner accent */}
        <div className="absolute -right-12 -top-12 h-24 w-24 rounded-full bg-gold/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
      </motion.div>
    </motion.div>
  )
}

export default function Experience() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="relative bg-espresso-light py-24 md:py-32">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-terracotta/10 blur-3xl" />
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
            The Experience
          </span>
          <h2 className="mb-6 font-serif text-4xl font-bold text-ivory md:text-5xl lg:text-6xl">
            More Than <span className="text-gradient-gold">Music</span>
          </h2>
          <p className="mx-auto max-w-2xl font-serif text-lg leading-relaxed text-ivory-muted">
            Iyana Africa creates immersive experiences that touch every aspect of the 
            human spirit, weaving together culture, healing, and ancestral wisdom.
          </p>
        </motion.div>

        {/* Experience Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.title}
              experience={experience}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
