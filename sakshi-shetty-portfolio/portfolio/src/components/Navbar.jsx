import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/portfolioData'
import { useActiveSection } from '../hooks/useActiveSection'
import ThemeToggle from './ThemeToggle'

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeSection = useActiveSection(navLinks.map((l) => l.id))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (id) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 font-mono-label transition-colors duration-300 ${
        scrolled
          ? 'bg-paper/90 dark:bg-dark-bg/90 backdrop-blur-md border-b border-line dark:border-dark-border'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <button
          onClick={() => handleNavClick('home')}
          className="text-sm sm:text-base text-ink dark:text-dark-text hover:text-amber-signal transition-colors"
        >
          <span className="text-amber-signal">sakshi</span>
          <span className="text-slate-soft dark:text-dark-muted">@dev</span>
          <span className="text-slate-soft dark:text-dark-muted">:~$</span>
        </button>

        <ul className="hidden md:flex items-center gap-1 text-[13px]">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNavClick(link.id)}
                className={`px-3 py-2 rounded transition-colors relative ${
                  activeSection === link.id
                    ? 'text-amber-signal'
                    : 'text-slate-soft dark:text-dark-muted hover:text-ink dark:hover:text-dark-text'
                }`}
              >
                ~/{link.label}
                {activeSection === link.id && (
                  <motion.span
                    layoutId="active-pill"
                    className="absolute left-2 right-2 -bottom-0.5 h-[2px] bg-amber-signal"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button
            className="md:hidden p-2 text-ink dark:text-dark-text"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-paper dark:bg-dark-bg border-t border-line dark:border-dark-border"
          >
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full text-left px-6 py-3 text-sm ${
                    activeSection === link.id
                      ? 'text-amber-signal'
                      : 'text-slate-soft dark:text-dark-muted'
                  }`}
                >
                  ~/{link.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
