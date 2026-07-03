import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5 }}
    >
      <p className="font-mono-label text-xs sm:text-sm text-amber-signal mb-2">{eyebrow}</p>
      <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink dark:text-dark-text">
        {title}
      </h2>
      <div className="mt-4 h-px w-16 bg-amber-signal" />
    </motion.div>
  )
}
