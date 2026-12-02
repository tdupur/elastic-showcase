import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, Card, tierColors } from '../components/ui'
import { AREAS, ROWS } from '../data/features'

function CoverageScene({ onNavigate, scenes }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const c = tierColors(isDark)
  const [hover, setHover] = useState(null)

  const stats = useMemo(() => {
    const per = AREAS.map(() => ({ total: 0, basic: 0 }))
    ROWS.forEach(r => { per[r[0]].total++; per[r[0]].basic += r[2] })
    const total = ROWS.length
    const basic = ROWS.reduce((n, r) => n + r[2], 0)
    return { per, total, basic, ent: total - basic }
  }, [])

  const explorerIndex = scenes?.findIndex(s => s.id === 'explorer')

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="At a Glance"
          before="Where Enterprise"
          gradient="Adds"
          after="Capability"
          sub="Every feature line on the official self-managed subscriptions page, grouped by area. Enterprise includes everything in Basic."
        />

        <div className="grid grid-cols-3 gap-4 mb-4">
          {[
            { label: 'Feature lines listed', value: stats.total, color: isDark ? '#fff' : '#1C1E23' },
            { label: 'Included free in Basic', value: stats.basic, color: c.basic },
            { label: 'Enterprise adds', value: stats.ent, color: c.ent },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }}>
              <Card isDark={isDark} className="py-3 px-4 text-center">
                <div className="text-code text-4xl font-bold" style={{ color: s.color }}>{s.value}</div>
                <div className={`text-xs uppercase tracking-wider mt-1 ${isDark ? 'text-white/60' : 'text-elastic-ink'}`}>{s.label}</div>
              </Card>
            </motion.div>
          ))}
        </div>

        <Card isDark={isDark} className="p-4">
          <div className="flex items-center justify-end gap-5 mb-2 text-xs">
            <span className="flex items-center gap-1.5"><i className="w-3 h-3 rounded-sm inline-block" style={{ background: c.basic }} /> In Basic (and Enterprise)</span>
            <span className="flex items-center gap-1.5"><i className="w-3 h-3 rounded-sm inline-block" style={{ background: c.ent }} /> Enterprise only</span>
          </div>
          <div className="space-y-1.5">
            {AREAS.map((area, i) => {
              const { total, basic } = stats.per[i]
              const pct = (basic / total) * 100
              return (
                <div
                  key={area}
                  className="grid grid-cols-[210px_1fr_90px] items-center gap-3"
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  style={{ opacity: hover === null || hover === i ? 1 : 0.55, transition: 'opacity .15s' }}
                >
                  <span className={`text-sm font-medium truncate ${isDark ? 'text-white/90' : 'text-elastic-dark-ink'}`}>{area}</span>
                  <div className="h-4 rounded-md overflow-hidden flex" style={{ backgroundColor: c.ent }}>
                    <motion.div
                      className="h-full"
                      style={{ backgroundColor: c.basic }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.3 + i * 0.03, duration: 0.6 }}
                    />
                  </div>
                  <span className="text-code text-xs text-right" style={{ color: isDark ? '#ffffffb3' : '#343741' }}>
                    {basic} / {total}
                  </span>
                </div>
              )
            })}
          </div>
        </Card>

        <p className={`text-xs mt-3 text-center ${isDark ? 'text-white/40' : 'text-elastic-ink/60'}`}>
          Counts are feature lines as listed on elastic.co/subscriptions. A capability can appear under more than one area.
          {explorerIndex >= 0 && (
            <> <button className="underline" onClick={() => onNavigate?.(explorerIndex)}>Browse every line</button>.</>
          )}
        </p>
      </div>
    </div>
  )
}

export default CoverageScene
