import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Mail } from 'lucide-react'
import { personal } from '../data/portfolioData'

const COMMAND = 'whoami'

export default function Hero() {
  const [typed, setTyped] = useState('')
  const [showOutput, setShowOutput] = useState(false)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      i++
      setTyped(COMMAND.slice(0, i))
      if (i === COMMAND.length) {
        clearInterval(interval)
        setTimeout(() => setShowOutput(true), 300)
      }
    }, 110)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-dot-grid text-line dark:text-dark-border opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_20%,transparent_75%)]" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 w-full grid md:grid-cols-[1.1fr,0.9fr] gap-12 items-center">
        <div>
          <div className="font-mono-label text-xs sm:text-sm rounded-lg border border-line dark:border-dark-border bg-white/60 dark:bg-dark-surface/60 backdrop-blur-sm p-4 sm:p-5 mb-8 inline-block w-full max-w-md">
            <div className="flex gap-1.5 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E8746A]" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-signal" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#5FB77E]" />
            </div>
            <p className="text-slate-soft dark:text-dark-muted">
              <span className="text-amber-signal">sakshi@dev</span>:~${' '}
              <span className="text-ink dark:text-dark-text">{typed}</span>
              {!showOutput && <span className="animate-blink">▍</span>}
            </p>
            {showOutput && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-1 text-ink dark:text-dark-text"
              >
                {personal.name.toLowerCase().replace(' ', '_')}
              </motion.p>
            )}
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-ink dark:text-dark-text"
          >
            {personal.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 font-display text-lg sm:text-xl text-navy dark:text-amber-bright"
          >
            {personal.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-5 text-slate-soft dark:text-dark-muted max-w-lg leading-relaxed"
          >
            {personal.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href={personal.resumeFile}
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-navy dark:bg-amber-signal text-paper dark:text-dark-bg font-medium text-sm hover:bg-navy-light dark:hover:bg-amber-bright transition-colors"
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-line dark:border-dark-border text-ink dark:text-dark-text font-medium text-sm hover:border-amber-signal hover:text-amber-signal transition-colors"
            >
              <Mail size={16} />
              Get in Touch
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="hidden md:block"
        >
          <div className="relative aspect-square max-w-sm mx-auto rounded-2xl border border-line dark:border-dark-border bg-white/50 dark:bg-dark-surface/50 backdrop-blur-sm p-6 font-mono-label text-xs leading-relaxed text-slate-soft dark:text-dark-muted overflow-hidden">
            <p className="text-amber-signal">// stack.json</p>
            <p className="mt-2">{'{'}</p>
            <p className="pl-4">"languages": ["JavaScript", "Go", "Java"],</p>
            <p className="pl-4">"frontend": ["React.js", "Next.js"],</p>
            <p className="pl-4">"backend": ["Node.js", "Express.js"],</p>
            <p className="pl-4">"database": ["MongoDB", "SQL"],</p>
            <p className="pl-4">"cgpa": 9.8,</p>
            <p className="pl-4">"status": "open_to_internships"</p>
            <p>{'}'}</p>
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        aria-label="Scroll to about section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-soft dark:text-dark-muted hover:text-amber-signal transition-colors"
      >
        <ArrowDown size={20} />
      </motion.button>
    </section>
  )
}
