import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.1 }}
      whileHover={{ y: -6 }}
      className="group rounded-2xl border border-line dark:border-dark-border bg-white/60 dark:bg-dark-surface/60 backdrop-blur-sm p-6 sm:p-7 flex flex-col h-full transition-shadow hover:shadow-xl hover:shadow-navy/5 dark:hover:shadow-black/30"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display font-bold text-xl text-ink dark:text-dark-text">
            {project.title}
          </h3>
          <p className="text-sm text-slate-soft dark:text-dark-muted mt-0.5">{project.subtitle}</p>
        </div>
        <span className="font-mono-label text-xs text-slate-soft dark:text-dark-muted shrink-0 mt-1">
          {project.year}
        </span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-ink/80 dark:text-dark-text/80">
        {project.description}
      </p>

      <ul className="mt-4 space-y-1.5">
        {project.features.map((f) => (
          <li key={f} className="text-sm text-slate-soft dark:text-dark-muted flex gap-2">
            <span className="text-amber-signal mt-1.5 w-1 h-1 rounded-full bg-amber-signal shrink-0" />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      {project.role && (
        <p className="mt-4 text-xs font-mono-label text-slate-soft dark:text-dark-muted border-l-2 border-amber-signal/50 pl-3">
          {project.role}
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-xs px-2.5 py-1 rounded-full bg-navy/5 dark:bg-white/5 text-navy dark:text-amber-bright border border-line dark:border-dark-border"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-6 pt-5 border-t border-line dark:border-dark-border flex gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink dark:text-dark-text hover:text-amber-signal transition-colors"
        >
          <Github size={16} />
          Code
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink dark:text-dark-text hover:text-amber-signal transition-colors"
          >
            <ExternalLink size={16} />
            Live Demo
          </a>
        )}
      </div>
    </motion.article>
  )
}
