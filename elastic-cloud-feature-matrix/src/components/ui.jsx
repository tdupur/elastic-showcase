import { motion } from 'framer-motion'

// Tier colours. Standard is muted: it is shown for comparison only.
export function tierColors(isDark) {
  return [
    isDark ? '#98A2B3' : '#69707D', // Standard
    isDark ? '#FEC514' : '#A87A00', // Gold
    isDark ? '#48EFCF' : '#0B64DD', // Platinum
    '#F04E98', // Enterprise
  ]
}

export function SceneHeader({ isDark, eyebrow, before, gradient, after, sub }) {
  return (
    <motion.div
      className="text-center mb-4"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <span className={`text-eyebrow text-sm ${isDark ? 'text-elastic-teal' : 'text-elastic-blue'}`}>
        {eyebrow}
      </span>
      <h2 className={`text-headline text-4xl md:text-5xl font-extrabold mt-3 ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>
        {before} <span className="gradient-text">{gradient}</span> {after}
      </h2>
      {sub && (
        <p className={`text-paragraph text-base mt-3 max-w-3xl mx-auto ${isDark ? 'text-elastic-light-grey' : 'text-elastic-ink'}`}>
          {sub}
        </p>
      )}
    </motion.div>
  )
}

export function Card({ isDark, className = '', children, style }) {
  return (
    <div
      style={style}
      className={`rounded-xl border ${
        isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-elastic-dev-blue/10'
      } ${className}`}
    >
      {children}
    </div>
  )
}

// Minimal, low-emphasis disclaimer. Standard is listed so the comparison is complete.
export function StandardNote({ isDark, className = '' }) {
  return (
    <p className={`text-[11px] leading-snug text-center ${isDark ? 'text-white/40' : 'text-elastic-ink/55'} ${className}`}>
      † Standard is shown for feature comparison only. It is not available on annual contracts (annual subscriptions start at Gold) and is offered month-to-month on pay-as-you-go plans.
    </p>
  )
}

export function Dagger({ show = true }) {
  return show ? <sup className="ml-0.5 opacity-70">†</sup> : null
}
