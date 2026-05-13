import { motion } from 'framer-motion'
import StreamingLinks from '../components/StreamingLinks'
import PlatformStreamButtons from '../components/PlatformStreamButtons'
import PageHeroSplit from '../components/PageHeroSplit'
import InlineBackLink from '../components/InlineBackLink'
import { HERO_IMAGE_ABOUT } from '../constants/media'

const bioParagraphs = [
  <>
    Iyana is a musician who carries one conviction through every song: the African family is whole. Not divided by
    ocean. Not split between those who stayed and those who were taken. Whole.
  </>,
  <>
    Her music does not separate the child in Accra from the child in Kingston. It does not speak to the continent and
    leave the diaspora behind, or celebrate the diaspora while forgetting those who never left. The grief and the
    pride, the wounds and the strength, the political fire and the quiet need to simply rest, all of it lives here
    together.
  </>,
  <>
    African people have always known what music is for. It is not only entertainment. It has been defiance. It has
    been healing. It has been the language of the enslaved when every other language was taken. When colonial powers
    banned the drum, it was not because it was noise. It was because it made African people one. The drum was
    communication. The drum was resistance. That is what Iyana is built on.
  </>,
  <>
    Her songs honour the freedom fighters who walked into fire so future generations could breathe. They speak the
    apology that four hundred years of ancestral silence never got to give. They remind people living in survival mode
    that they are allowed to put it down and rest. They tell anyone who was taught to doubt themselves that their
    worth was written long before the world had a chance to wound them.
  </>,
  <>
    This music also holds something that is easy to lose sight of when the world feels overwhelming: slavery and
    colonisation lasted for centuries. African people have not been free for even half that time. Every generation since
    has been navigating waters that have never been charted before, making real progress that does not always feel like
    enough. Iyana does not ask anyone to pretend the fight is over. But she refuses to let anyone give up either.
  </>,
  <>
    Iyana is an AI musician, created by a songwriter from Africa who spent years learning and unlearning, sitting with
    the true weight of what has been done to African people, and asking why there was no music that held all of it at
    once. So she built it.
  </>,
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
}

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
}

export default function About() {
  return (
    <main className="min-h-screen bg-charcoal pb-24">
      <header className="border-b border-gold/10 bg-charcoal px-6 pt-28 pb-4 sm:px-10 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-7xl">
          <InlineBackLink />
        </div>
      </header>

      <PageHeroSplit
        eyebrow="About"
        title={
          <>
            About <span className="text-gold">Iyana</span>
          </>
        }
        subtitle="Music that holds the whole African family — continent and diaspora — in one voice."
        imageSrc={HERO_IMAGE_ABOUT}
        imageAlt="Iyana"
        gradientStrength="strong"
      />

      <section className="relative overflow-hidden border-y border-gold/10 bg-espresso py-20 md:py-28">
        <div className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-gold/8 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-terracotta/10 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

        <div className="relative mx-auto max-w-3xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mb-12 flex items-center gap-4"
          >
            <span className="h-px flex-1 max-w-[72px] bg-gradient-to-r from-transparent to-gold/50" aria-hidden />
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.38em] text-gold/85">The story</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/50" aria-hidden />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-serif text-xl font-medium leading-relaxed text-ivory md:text-2xl md:leading-relaxed"
          >
            {bioParagraphs[0]}
          </motion.p>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
            className="mt-12 space-y-10 border-l border-gold/20 pl-6 md:mt-14 md:space-y-12 md:pl-10"
          >
            {bioParagraphs.slice(1, 3).map((p, i) => (
              <motion.p key={i} variants={item} className="font-serif text-lg leading-relaxed text-ivory-muted md:text-xl">
                {p}
              </motion.p>
            ))}
          </motion.div>

          <motion.figure
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative my-14 overflow-hidden rounded-2xl border border-gold/20 bg-charcoal/60 p-8 shadow-xl shadow-black/20 md:my-16 md:p-10"
          >
            <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-gold/80 via-gold/40 to-gold/20" aria-hidden />
            <blockquote className="relative pl-5 font-serif text-xl italic leading-snug text-ivory md:pl-6 md:text-2xl md:leading-snug">
              The drum was communication. The drum was resistance.{' '}
              <span className="text-gold not-italic">That is what Iyana is built on.</span>
            </blockquote>
          </motion.figure>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
            className="space-y-10 md:space-y-12"
          >
            {bioParagraphs.slice(3).map((p, i) => (
              <motion.p key={i} variants={item} className="font-serif text-lg leading-relaxed text-ivory-muted md:text-xl">
                {p}
              </motion.p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mt-16 overflow-hidden rounded-2xl border border-gold/20 bg-gradient-to-br from-charcoal/90 via-card/80 to-charcoal/90 p-8 text-center md:mt-20 md:p-12"
          >
            <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, #cbac89 0%, transparent 45%)' }} />
            <p className="relative mb-2 font-sans text-[11px] font-bold uppercase tracking-[0.32em] text-gold/80">
              Listen everywhere
            </p>
            <p className="relative mx-auto mb-8 max-w-md font-serif text-sm leading-relaxed text-ivory-muted">
              Stream the catalogue on your platform of choice — same music, one journey.
            </p>
            <div className="relative flex flex-col items-center gap-8">
              <PlatformStreamButtons layout="horizontal" size="compact" />
              <div className="h-px w-full max-w-xs bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
              <StreamingLinks compact />
            </div>
          </motion.div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </section>
    </main>
  )
}
