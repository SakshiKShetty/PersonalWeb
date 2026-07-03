import { motion } from 'framer-motion'
import { Mail, Phone, Github, Linkedin, MapPin } from 'lucide-react'
import { personal } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const links = [
  {
    label: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
    icon: Mail,
  },
  {
    label: 'Phone',
    value: personal.phone,
    href: `tel:${personal.phone.replace(/\s/g, '')}`,
    icon: Phone,
  },
  {
    label: 'GitHub',
    value: 'github.com/SakshiKShetty',
    href: personal.github,
    icon: Github,
  },
  {
    label: 'LinkedIn',
    value: 'in/sakshi-shetty-14b9952a4',
    href: personal.linkedin,
    icon: Linkedin,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="bg-white/40 dark:bg-dark-surface/30 border-t border-line dark:border-dark-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
        <SectionHeading eyebrow="~/contact" title="Get in Touch" />

        <p className="mt-6 max-w-lg text-slate-soft dark:text-dark-muted flex items-center gap-2">
          <MapPin size={16} className="text-amber-signal shrink-0" />
          {personal.location}
        </p>

        <div className="mt-8 grid sm:grid-cols-2 gap-4">
          {links.map(({ label, value, href, icon: Icon }, idx) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
              className="flex items-center gap-4 rounded-xl border border-line dark:border-dark-border p-5 bg-paper dark:bg-dark-bg hover:border-amber-signal transition-colors"
            >
              <span className="w-10 h-10 rounded-full bg-navy/5 dark:bg-white/5 flex items-center justify-center text-amber-signal shrink-0">
                <Icon size={18} />
              </span>
              <span>
                <span className="block text-xs font-mono-label text-slate-soft dark:text-dark-muted">
                  {label}
                </span>
                <span className="block text-sm font-medium text-ink dark:text-dark-text">
                  {value}
                </span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
