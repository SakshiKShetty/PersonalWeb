import { personal } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="border-t border-line dark:border-dark-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono-label text-xs text-slate-soft dark:text-dark-muted">
          © {new Date().getFullYear()} {personal.name}
        </p>
        <p className="font-mono-label text-xs text-slate-soft dark:text-dark-muted">
          built with react + tailwind
        </p>
      </div>
    </footer>
  )
}
