import { motion } from 'framer-motion'
import { useState } from 'react'
import { Send, CheckCircle2, Instagram, Youtube, Facebook, Music, Mail, MapPin, Globe } from 'lucide-react'
import PageHeroSplit from '../components/PageHeroSplit'
import InlineBackLink from '../components/InlineBackLink'
import { HERO_IMAGE_CONTACT } from '../constants/media'
import { submitToWeb3Forms } from '../lib/web3forms'
import { STREAMING } from '../lib/music'

const subjectLabels: Record<string, string> = {
  booking: 'Booking / Event',
  collaboration: 'Collaboration',
  press: 'Press / Media',
  support: 'Support',
  general: 'General',
}

const socialLinks = [
  {
    name: 'Instagram',
    icon: Instagram,
    url: 'https://www.instagram.com/iyana.africa',
    color: 'hover:border-pink-500/50 hover:text-pink-400',
  },
  {
    name: 'Facebook',
    icon: Facebook,
    url: 'https://www.facebook.com/IyanaAfrica',
    color: 'hover:border-blue-500/50 hover:text-blue-400',
  },
  {
    name: 'YouTube',
    icon: Youtube,
    url: STREAMING.youtube,
    color: 'hover:border-red-500/50 hover:text-red-400',
  },
  {
    name: 'Audiomack',
    icon: Music,
    url: STREAMING.audiomack,
    color: 'hover:border-orange-500/50 hover:text-orange-400',
  },
]

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const category = subjectLabels[formState.subject] ?? formState.subject
    const result = await submitToWeb3Forms({
      subject: `[Iyana Contact] ${category}`,
      from_name: formState.name,
      email: formState.email,
      message: `Category: ${category}\n\n${formState.message}`,
    })
    setLoading(false)
    if (result.ok) {
      setSubmitted(true)
      setFormState({ name: '', email: '', subject: '', message: '' })
    } else {
      setError(result.message)
    }
  }

  const inputBase =
    'w-full rounded-none border border-gold/15 bg-charcoal/70 px-5 py-4 font-serif text-base text-white placeholder:text-white/45 backdrop-blur-sm transition-all duration-300 focus:border-gold/45 focus:outline-none focus:ring-1 focus:ring-gold/25 hover:border-gold/25'

  return (
    <div className="relative min-h-screen bg-charcoal">
      <header className="border-b border-gold/10 px-6 pt-28 pb-4 sm:px-10 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-7xl">
          <InlineBackLink />
        </div>
      </header>

      <PageHeroSplit
        eyebrow="Get In Touch"
        title={
          <>
            Let&apos;s <span className="text-gold">Connect</span>
          </>
        }
        subtitle="For licensing, press, bookings, or sharing how the music found you — reach out any time."
        imageSrc={HERO_IMAGE_CONTACT}
        imageAlt="Iyana"
        gradientStrength="strong"
      />

      <div className="relative bg-gradient-to-b from-espresso to-charcoal">
        <div className="mx-auto max-w-7xl px-6 pb-28 pt-16 lg:px-8 lg:pb-36">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.65fr] lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75 }}
              className="space-y-10"
            >
              <div>
                <h2 className="font-sans text-[11px] font-bold uppercase tracking-[0.38em] text-gold">Details</h2>
              </div>

              <div className="rounded-none border border-gold/15 bg-charcoal/50 p-6 backdrop-blur-sm">
                <div className="flex gap-4">
                  <Mail className="h-6 w-6 shrink-0 text-gold" />
                  <div>
                    <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-gold/75">Email</p>
                    <a
                      href="mailto:iyana@wintramedia.com"
                      className="mt-1 block font-serif text-lg font-semibold text-ivory transition-colors hover:text-gold"
                    >
                      iyana@wintramedia.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-none border border-gold/15 bg-charcoal/50 p-6 backdrop-blur-sm">
                <div className="flex gap-4">
                  <MapPin className="h-6 w-6 shrink-0 text-gold" />
                  <div>
                    <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-gold/75">
                      Based
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-ivory">Africa</p>
                    <p className="mt-1 font-serif text-sm text-ivory-muted">Available globally</p>
                  </div>
                </div>
              </div>

              <div className="rounded-none border border-gold/15 bg-charcoal/50 p-6 backdrop-blur-sm">
                <div className="flex gap-4">
                  <Globe className="h-6 w-6 shrink-0 text-gold" />
                  <div>
                    <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-gold/75">
                      Website
                    </p>
                    <a
                      href="https://iyanaworld.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block font-serif text-lg font-semibold text-ivory transition-colors hover:text-gold"
                    >
                      iyanaworld.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-none border border-gold/10 bg-charcoal/40 p-6">
                <p className="mb-4 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-gold/75">
                  Follow
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {socialLinks.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 border border-ivory/10 bg-charcoal/60 px-3 py-2.5 font-sans text-[10px] font-medium uppercase tracking-wider text-ivory-muted transition-colors ${s.color}`}
                    >
                      <s.icon className="h-3.5 w-3.5" />
                      {s.name}
                    </a>
                  ))}
                </div>
              </div>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.06 }}
            >
              <div className="relative overflow-hidden rounded-none border border-gold/15 bg-espresso/50 p-8 backdrop-blur-md md:p-12">
                <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gold/10 ring-1 ring-gold/30">
                      <CheckCircle2 className="h-10 w-10 text-gold" />
                    </div>
                    <h3 className="mb-3 font-serif text-3xl font-bold text-ivory">Message Sent!</h3>
                    <p className="font-serif text-lg text-ivory-muted">
                      Thank you for reaching out. We&apos;ll get back to you within 48 hours.
                    </p>
                    <motion.button
                      onClick={() => {
                        setSubmitted(false)
                        setError(null)
                        setFormState({ name: '', email: '', subject: '', message: '' })
                      }}
                      className="mt-8 rounded-none border border-gold/35 bg-gold/10 px-8 py-3 font-sans text-[11px] font-bold uppercase tracking-[0.26em] text-gold transition-colors hover:bg-gold/20"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Send Another
                    </motion.button>
                  </div>
                ) : (
                  <>
                    <h2 className="mb-2 font-serif text-2xl font-bold text-ivory">Send a Message</h2>
                    <p className="mb-10 font-serif text-sm text-ivory-muted">
                      Name, email, subject, and message — we read every note.
                    </p>

                    {error ? (
                      <p
                        className="mb-6 border border-red-500/35 bg-red-500/10 px-4 py-3 font-serif text-sm text-red-200/95"
                        role="alert"
                      >
                        {error}
                      </p>
                    ) : null}

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="mb-2 block font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-ivory-muted/80">
                            Name *
                          </label>
                          <input
                            name="name"
                            type="text"
                            required
                            value={formState.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            className={inputBase}
                          />
                        </div>
                        <div>
                          <label className="mb-2 block font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-ivory-muted/80">
                            Email *
                          </label>
                          <input
                            name="email"
                            type="email"
                            required
                            value={formState.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                            className={inputBase}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-ivory-muted/80">
                          Subject *
                        </label>
                        <select
                          name="subject"
                          required
                          value={formState.subject}
                          onChange={handleChange}
                          className={inputBase}
                        >
                          <option value="" disabled>
                            Select…
                          </option>
                          <option value="booking">Booking / Event</option>
                          <option value="collaboration">Collaboration</option>
                          <option value="press">Press / Media</option>
                          <option value="support">Support</option>
                          <option value="general">General</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-2 block font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-ivory-muted/80">
                          Message *
                        </label>
                        <textarea
                          name="message"
                          required
                          rows={6}
                          value={formState.message}
                          onChange={handleChange}
                          placeholder="Tell us more…"
                          className={`${inputBase} resize-none`}
                        />
                      </div>

                      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                        <p className="font-sans text-[10px] text-ivory-muted/45">* Required</p>
                        <motion.button
                          type="submit"
                          disabled={loading}
                          className="inline-flex items-center justify-center gap-2 rounded-none bg-gold px-10 py-4 font-sans text-[11px] font-bold uppercase tracking-[0.26em] text-charcoal transition-colors hover:bg-gold-light disabled:opacity-60"
                          whileHover={!loading ? { y: -1 } : {}}
                          whileTap={!loading ? { scale: 0.98 } : {}}
                        >
                          {loading ? (
                            'Sending…'
                          ) : (
                            <>
                              <Send className="h-4 w-4" />
                              Send Message
                            </>
                          )}
                        </motion.button>
                      </div>
                    </form>
                  </>
                )}
              </div>

              <p className="mt-8 text-center font-sans text-[10px] uppercase tracking-[0.24em] text-ivory-muted/50">
                Prefer email?{' '}
                <a href="mailto:iyana@wintramedia.com" className="text-gold transition-colors hover:underline">
                  iyana@wintramedia.com
                </a>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
