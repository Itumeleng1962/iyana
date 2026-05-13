import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

const navLinks = [
  { name: 'Home', href: '/', isRoute: true },
  { name: 'About', href: '/about', isRoute: true },
  { name: 'Music', href: '/music', isRoute: true },
  { name: 'Contact', href: '/contact', isRoute: true },
  { name: 'Donations', href: '/donations', isRoute: true },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const isHome = pathname === '/'
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 48)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const translucent =
    isHome && !isScrolled && !isMobileMenuOpen
      ? 'border-transparent bg-transparent py-6'
      : 'border-gold/10 bg-charcoal/94 py-4 backdrop-blur-xl'

  const linkCls = (active: boolean) =>
    `font-sans text-[11px] font-semibold uppercase tracking-[0.3em] transition-colors ${
      active ? 'text-white' : 'text-white/80 hover:text-white'
    }`

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.75, ease: 'easeOut' }}
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-all duration-500 ${translucent}`}
    >
      <div className="relative mx-auto flex max-w-[1920px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <motion.div whileHover={{ scale: 1.02 }} className="relative z-[60]">
          <Link
            to="/"
            className="font-serif text-2xl font-semibold italic tracking-[0.12em] text-gold sm:text-[1.65rem]"
          >
            Iyana
          </Link>
        </motion.div>

        {/* Centered desktop nav — Jada-style (lg+ avoids overlap with logo / CTA) */}
        <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:flex">
          <div className="flex items-center gap-10">
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.isRoute ? (
                  <Link to={link.href} className={`${linkCls(isActive(link.href))} relative`}>
                    {link.name}
                    {isActive(link.href) && (
                      <span className="absolute -bottom-2 left-0 right-0 mx-auto h-px max-w-[2.2rem] bg-gold/90" />
                    )}
                  </Link>
                ) : (
                  <a href={link.href} className={linkCls(false)}>
                    {link.name}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="hidden items-center lg:flex lg:justify-end lg:gap-5">
          <motion.a
            href="#music"
            onClick={(event) => {
              event.preventDefault()
              navigate('/music')
            }}
            className="rounded-none bg-gold px-7 py-[0.7rem] font-sans text-[11px] font-bold uppercase tracking-[0.26em] text-charcoal shadow-md shadow-black/25 transition-colors hover:bg-gold-light"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.985 }}
          >
            Stream Now
          </motion.a>
        </div>

        <button
          type="button"
          className="relative z-[60] text-white lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} strokeWidth={1.75} /> : <Menu size={24} strokeWidth={1.75} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-gold/10 bg-charcoal/98 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-6">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={link.href}
                    className={`block py-3 font-sans text-sm uppercase tracking-[0.28em] ${
                      isActive(link.href) ? 'text-gold' : 'text-white/85'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.a
                href="#music"
                onClick={(event) => {
                  event.preventDefault()
                  navigate('/music')
                  setIsMobileMenuOpen(false)
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mt-4 rounded-none bg-gold py-3.5 text-center font-sans text-xs font-bold uppercase tracking-[0.28em] text-charcoal"
              >
                Stream Now
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
