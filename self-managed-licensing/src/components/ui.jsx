import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck, faPlus } from '@fortawesome/free-solid-svg-icons'

// Tier colours: Basic = teal (dark) / blue (light), Enterprise = pink.
export function tierColors(isDark) {
  return {
    basic: isDark ? '#48EFCF' : '#0B64DD',
    ent: '#F04E98',
  }
}

export function SceneHeader({ isDark, eyebrow, before, gradient, after, sub }) {
  return (
    <motion.div
      className="text-center mb-5"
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

export function TierPill({ isDark, tier, children }) {
  const c = tierColors(isDark)[tier]
  return (
    <span
      className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full"
      style={{ backgroundColor: `${c}22`, color: c, border: `1px solid ${c}55` }}
    >
      {children}
    </span>
  )
}

export function Chip({ isDark, tier, children }) {
  const c = tierColors(isDark)[tier]
  return (
    <span
      className="inline-block text-xs font-medium px-2.5 py-1 rounded-md"
      style={{ backgroundColor: `${c}18`, color: isDark ? '#fff' : '#1C1E23', border: `1px solid ${c}40` }}
    >
      {children}
    </span>
  )
}

// Rows of "need" -> what Basic gives vs. what Enterprise adds.
// rows: [{ need, icon, basic: [str], ent: [str], note? }]
export function CompareRows({ isDark, rows, basicLabel = 'Free and Open (Basic)', entLabel = 'Enterprise adds' }) {
  const c = tierColors(isDark)
  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-[170px_1fr_1.5fr] gap-3 px-1">
        <div />
        <div className="text-xs font-bold uppercase tracking-wider" style={{ color: c.basic }}>
          <FontAwesomeIcon icon={faCheck} className="mr-1.5" />{basicLabel}
        </div>
        <div className="text-xs font-bold uppercase tracking-wider" style={{ color: c.ent }}>
          <FontAwesomeIcon icon={faPlus} className="mr-1.5" />{entLabel}
        </div>
      </div>
      {rows.map((row, i) => (
        <motion.div
          key={row.need}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 + i * 0.07 }}
        >
          <Card isDark={isDark} className="p-3 grid grid-cols-[170px_1fr_1.5fr] gap-3 items-start">
            <div className="flex items-center gap-2.5">
              {row.icon && (
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${c.ent}20` }}>
                  <FontAwesomeIcon icon={row.icon} style={{ color: c.ent }} className="text-sm" />
                </div>
              )}
              <h3 className={`font-bold text-sm leading-tight ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{row.need}</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {row.basic.map(b => <Chip key={b} isDark={isDark} tier="basic">{b}</Chip>)}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {row.ent.map(e => <Chip key={e} isDark={isDark} tier="ent">{e}</Chip>)}
            </div>
          </Card>
          {row.note && (
            <p className={`text-[11px] mt-1 px-1 ${isDark ? 'text-white/45' : 'text-elastic-ink/60'}`}>{row.note}</p>
          )}
        </motion.div>
      ))}
    </div>
  )
}

export function Footnote({ isDark, children }) {
  return (
    <p className={`text-xs mt-4 text-center ${isDark ? 'text-white/40' : 'text-elastic-ink/60'}`}>{children}</p>
  )
}
