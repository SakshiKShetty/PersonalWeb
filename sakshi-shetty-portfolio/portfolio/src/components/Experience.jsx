import { motion } from 'framer-motion'
import { experience } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Experience() {
  if (!experience || experience.length === 0) return null

  return (
    <section id="experience" className="bg-white/40 dark:bg-dark-surface/30 border-y border-line dark:border-dark-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
        <SectionHeading eyebrow="~/experience" title="Experience" />

        <div className="mt-10 space-y-6">
          {experience.map((job, idx) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="rounded-xl border border-line dark:border-dark-border bg-paper dark:bg-dark-bg p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold text-lg text-ink dark:text-dark-text">
                    {job.role}
                  </h3>
                  <p className="text-amber-signal text-sm mt-0.5">
                    {job.company} · {job.location}
                  </p>
                </div>
                <span className="font-mono-label text-xs text-slate-soft dark:text-dark-muted">
                  {job.period}
                </span>
              </div>

              <ul className="mt-4 space-y-2">
                {job.points.map((point) => (
                  <li key={point} className="text-sm text-slate-soft dark:text-dark-muted flex gap-2">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-amber-signal shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
