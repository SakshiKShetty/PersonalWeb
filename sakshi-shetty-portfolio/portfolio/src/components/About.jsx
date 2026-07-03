import { motion } from 'framer-motion'
import { personal, additionalInfo } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
      <SectionHeading eyebrow="~/about" title="About Me" />

      <div className="grid md:grid-cols-[1.4fr,1fr] gap-10 mt-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-lg sm:text-xl leading-relaxed text-ink dark:text-dark-text"
        >
          {personal.summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-xl border border-line dark:border-dark-border p-6 bg-white/50 dark:bg-dark-surface/50 backdrop-blur-sm space-y-5"
        >
          <div>
            <p className="font-mono-label text-xs text-amber-signal mb-2">soft_skills</p>
            <div className="flex flex-wrap gap-2">
              {additionalInfo.softSkills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-2.5 py-1 rounded-full border border-line dark:border-dark-border text-slate-soft dark:text-dark-muted"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono-label text-xs text-amber-signal mb-2">languages</p>
            <div className="flex flex-wrap gap-2">
              {additionalInfo.languages.map((lang) => (
                <span
                  key={lang}
                  className="text-xs px-2.5 py-1 rounded-full border border-line dark:border-dark-border text-slate-soft dark:text-dark-muted"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
