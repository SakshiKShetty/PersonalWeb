import { motion } from 'framer-motion'
import { skills } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section id="skills" className="bg-white/40 dark:bg-dark-surface/30 border-y border-line dark:border-dark-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
        <SectionHeading eyebrow="~/skills" title="Skills" />

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className="rounded-xl border border-line dark:border-dark-border bg-paper dark:bg-dark-bg p-5"
            >
              <p className="font-mono-label text-xs text-amber-signal mb-3">{group.category}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-sm px-3 py-1.5 rounded-lg bg-navy/5 dark:bg-white/5 text-ink dark:text-dark-text border border-line dark:border-dark-border"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
