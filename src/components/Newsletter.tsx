import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { useState } from 'react'
import { submitToWeb3Forms } from '../lib/web3forms'

export default function Newsletter({ placement = 'page' }: { placement?: 'page' | 'underStrip' }) {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setError(null)
    setLoading(true)
    const result = await submitToWeb3Forms({
      subject: '[Iyana] Newsletter signup',
      from_name: 'Newsletter signup',
      email: email.trim(),
      message: `New newsletter subscription request.\n\nEmail: ${email.trim()}`,
    })
    setLoading(false)
    if (result.ok) {
      setIsSubscribed(true)
      setEmail('')
    } else {
      setError(result.message)
    }
  }

  const isUnderStrip = placement === 'underStrip'

  return (
    <section
      className={
        isUnderStrip
          ? 'relative border-t border-gold/15 bg-espresso/95 py-10 md:py-12'
          : 'relative overflow-hidden border-b border-gold/10 bg-charcoal py-20 md:py-24'
      }
    >
      {!isUnderStrip ? (
        <>
          <div className="pointer-events-none absolute left-1/4 top-0 h-40 w-40 rounded-full bg-gold/10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-1/4 h-48 w-48 rounded-full bg-terracotta/10 blur-3xl" />
        </>
      ) : null}
      <div className={isUnderStrip ? 'relative mx-auto max-w-7xl px-6 lg:px-8' : 'relative mx-auto max-w-5xl px-6 lg:px-8'}>
        <div
          className={
            isUnderStrip
              ? 'border border-gold/15 bg-charcoal/40 p-6 text-ivory backdrop-blur-sm md:p-8'
              : 'relative overflow-hidden border border-gold/20 bg-gradient-to-br from-card/90 via-charcoal/95 to-espresso/40 p-8 text-ivory shadow-xl shadow-black/30 md:p-12'
          }
        >
          {!isUnderStrip ? (
            <>
              <div className="pointer-events-none absolute left-0 top-0 h-8 w-8 border-l-2 border-t-2 border-gold/25" />
              <div className="pointer-events-none absolute right-0 top-0 h-8 w-8 border-r-2 border-t-2 border-gold/25" />
              <div className="pointer-events-none absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-gold/20" />
              <div className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 border-gold/20" />
            </>
          ) : null}
          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-sans text-3xl font-black">
                Stay <span className="text-gradient-gold">Connected</span>
              </h2>
              <p className="mt-2 font-serif text-base text-ivory-muted">
                Receive updates on new releases and events.
              </p>
            </div>

            {!isSubscribed ? (
              <div className="w-full max-w-md space-y-3">
                {error ? (
                  <p className="font-serif text-sm text-red-300/95" role="alert">
                    {error}
                  </p>
                ) : null}
                <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold/70" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full rounded-sm border border-gold/20 bg-charcoal py-3 pl-11 pr-4 font-sans text-sm text-white placeholder:text-white/45 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40"
                      required
                      disabled={loading}
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={loading}
                    className="rounded-sm bg-gold px-6 py-3 font-sans text-sm font-bold uppercase tracking-wider text-charcoal hover:bg-gold-light disabled:opacity-60"
                    whileHover={loading ? undefined : { scale: 1.02 }}
                    whileTap={loading ? undefined : { scale: 0.98 }}
                  >
                    {loading ? 'Sending…' : 'Subscribe'}
                  </motion.button>
                </form>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-gold/30 bg-gold/10 px-6 py-4"
              >
                <p className="font-serif text-gold">Thank you for joining the journey.</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
