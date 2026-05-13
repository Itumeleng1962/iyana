import { motion } from 'framer-motion'
import { Instagram, Youtube, Facebook } from 'lucide-react'
import { Link } from 'react-router-dom'
import { STREAMING } from '../lib/music'

const socialIcons = [
  { icon: Instagram, href: 'https://www.instagram.com/iyana.africa', label: 'Instagram' },
  { icon: Facebook, href: 'https://www.facebook.com/IyanaAfrica', label: 'Facebook' },
  { icon: Youtube, href: STREAMING.youtube, label: 'YouTube' },
  {
    icon: () => (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
      </svg>
    ),
    href: 'https://www.tiktok.com/@iyana.africa',
    label: 'TikTok',
  },
]

const quickLinks = [
  { name: 'Home', href: '/', isRoute: true },
  { name: 'About', href: '/about', isRoute: true },
  { name: 'Music', href: '/music', isRoute: true },
  { name: 'Contact', href: '/contact', isRoute: true },
  { name: 'Donations', href: '/donations', isRoute: true },
]

const legalLinks = [
  { name: 'Privacy Policy', href: '/privacy-policy', isRoute: true },
  { name: 'Terms of Service', href: '/terms-of-service', isRoute: true },
]

export default function Footer() {
  return (
    <footer className="relative bg-charcoal pt-16">
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 pb-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <motion.div whileHover={{ scale: 1.02 }}>
              <Link to="/" className="inline-block font-serif text-3xl font-semibold tracking-wider">
                <span className="text-gradient-gold">Iyana</span>
              </Link>
            </motion.div>

            <p className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-gold/70">
              Music · Heritage · Remembrance
            </p>

            <p className="mt-5 max-w-sm font-serif text-sm leading-relaxed text-ivory-muted">
              Music that educates, heals, and instills pride in people of African descent.
            </p>

            <div className="mt-7 flex gap-3">
              {socialIcons.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-muted/30 text-ivory-muted transition-all hover:border-gold/50 hover:bg-gold/10 hover:text-gold"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.35em] text-gold/85">Quick Links</h3>
            <nav className="mt-5 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="font-serif text-sm text-ivory-muted transition-colors hover:text-gold"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.35em] text-gold/85">Get In Touch</h3>
            <ul className="mt-5 space-y-3 font-serif text-sm leading-relaxed text-ivory-muted">
              <li>Africa</li>
              <li>
                <a href="mailto:iyana@wintramedia.com" className="transition-colors hover:text-gold">
                  iyana@wintramedia.com
                </a>
              </li>
              <li>
                <a
                  href="https://iyanaworld.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold"
                >
                  iyanaworld.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border py-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="font-sans text-sm text-muted-foreground">
              © {new Date().getFullYear()} Iyana. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {legalLinks.map((link) => (
                <Link key={link.name} to={link.href} className="font-serif text-xs text-muted-foreground transition-colors hover:text-gold">
                  {link.name}
                </Link>
              ))}
              <p className="hidden font-serif text-xs italic text-muted-foreground sm:block">
                Every song carries knowledge. Every rhythm carries remembrance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
