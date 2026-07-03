import { motion } from 'framer-motion'
import { Award, GraduationCap } from 'lucide-react'
import { certifications, education } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Certifications() {
  return (
    <section id="certifications" className="max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
      <SectionHeading eyebrow="~/certifications" title="Certifications & Education" />

      <div className="mt-10 grid md:grid-cols-2 gap-10">
        <div>
          <p className="font-mono-label text-xs text-slate-soft dark:text-dark-muted mb-4 flex items-center gap-2">
            <Award size={14} className="text-amber-signal" /> certifications
          </p>
          <div className="space-y-3">
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="rounded-lg border border-line dark:border-dark-border p-4 bg-white/50 dark:bg-dark-surface/50"
              >
                <p className="text-sm font-medium text-ink dark:text-dark-text">{cert.name}</p>
                <p className="text-xs text-slate-soft dark:text-dark-muted mt-0.5">{cert.issuer}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono-label text-xs text-slate-soft dark:text-dark-muted mb-4 flex items-center gap-2">
            <GraduationCap size={14} className="text-amber-signal" /> education
          </p>
          <div className="space-y-3">
            {education.map((edu, idx) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="rounded-lg border border-line dark:border-dark-border p-4 bg-white/50 dark:bg-dark-surface/50"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-medium text-ink dark:text-dark-text">{edu.institution}</p>
                  <span className="font-mono-label text-[11px] text-slate-soft dark:text-dark-muted shrink-0">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs text-slate-soft dark:text-dark-muted mt-1">
                  {edu.degree} · {edu.detail}
                </p>
                <p className="text-xs text-slate-soft dark:text-dark-muted">{edu.location}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
