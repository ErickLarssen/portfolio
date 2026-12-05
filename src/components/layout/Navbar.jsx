import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import MagneticButton from '../ui/MagneticButton'
import LanguageToggle from '../ui/LanguageToggle'
import { EagleMark, GithubIcon, LinkedinIcon, WhatsappIcon } from '../ui/Brand'
import { useContent } from '../../i18n/context'

const sections = ['sobre', 'projetos', 'servicos', 'processo', 'recrutadores', 'idiomas', 'contato']
const MotionLink = motion.create(Link)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const { profile, ui } = useContent()
  const { pathname, search } = useLocation()
  // "Projetos" abre a página com todos os projetos; os demais itens são seções da home.
  // search mantém o ?lang= ao navegar.
  const navLinks = sections.map((id) => ({
    id,
    label: ui.nav.links[id],
    to: id === 'projetos' ? { pathname: '/projetos', search } : { pathname: '/', search, hash: `#${id}` },
    current: id === 'projetos' && pathname === '/projetos',
  }))

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 80))

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'backdrop-blur-xl bg-ink-950/80 border-b border-white/5 py-3' : 'bg-transparent py-5'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link to={{ pathname: '/', search, hash: '#inicio' }} className="flex items-center gap-3 z-50" aria-label={ui.nav.home}>
            <EagleMark className="w-9 h-9" title="" />
            <span className="font-body text-sm font-bold tracking-[0.25em] uppercase text-mist-100 whitespace-nowrap">Erick Silva</span>
          </Link>

          <nav className="hidden xl:flex items-center gap-6 2xl:gap-8" aria-label={ui.nav.main}>
            {navLinks.map((link) => (
              <Link
                key={link.id}
                to={link.to}
                aria-current={link.current ? 'page' : undefined}
                className={`font-body text-sm hover:text-mist-100 transition-colors relative group ${link.current ? 'text-mist-100' : 'text-mist-900'}`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-px bg-gold group-hover:w-full transition-all duration-300 ${link.current ? 'w-full' : 'w-0'}`} />
              </Link>
            ))}
          </nav>

          <div className="hidden xl:flex items-center gap-4">
            <LanguageToggle />
            <MagneticButton
              as="a"
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="gap-2 px-5 xl:px-6 py-2.5 whitespace-nowrap rounded-full border border-gold text-gold text-sm font-medium hover:bg-gold hover:text-ink-950 transition-colors"
            >
              <WhatsappIcon size={16} />
              {ui.nav.cta}
            </MagneticButton>
          </div>

          <div className="xl:hidden z-50 flex items-center gap-3">
            <LanguageToggle />
            <button
              className="text-mist-100 p-2"
              onClick={() => setOpen(!open)}
              aria-label={open ? ui.nav.closeMenu : ui.nav.openMenu}
              aria-expanded={open}
            >
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink-900 z-40 flex flex-col justify-center px-6"
          >
            <nav className="flex flex-col gap-5 mt-10" aria-label={ui.nav.menu}>
              {navLinks.map((link, i) => (
                <MotionLink
                  key={link.id}
                  to={link.to}
                  aria-current={link.current ? 'page' : undefined}
                  initial={{ x: -60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.06, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className={`font-display text-5xl hover:text-gold transition-colors ${link.current ? 'text-gold' : 'text-mist-100'}`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </MotionLink>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-12 left-6 flex gap-6 text-mist-900"
            >
              <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="hover:text-mist-100" aria-label="WhatsApp"><WhatsappIcon size={24} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-mist-100" aria-label="LinkedIn"><LinkedinIcon size={24} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-mist-100" aria-label="GitHub"><GithubIcon size={24} /></a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
