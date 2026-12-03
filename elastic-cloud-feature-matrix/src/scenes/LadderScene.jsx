import { motion, AnimatePresence } from 'framer-motion'
import { useMemo, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, Card, StandardNote, Dagger, tierColors } from '../components/ui'
import { TIER_NAMES, addedAt, explorerHandoff } from '../data/stats'
import { AREAS } from '../data/matrix'

const START_IDS = ['all', 'gold', 'platinum', 'enterprise']
const CHIPS_PER_CARD = 4

function LadderScene({ onNavigate, scenes }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const colors = tierColors(isDark)
  const [step, setStep] = useState(1) // tier index being stepped up to

  const explorerIndex = scenes?.findIndex(s => s.id === 'explorer') ?? -1

  const { added, groups } = useMemo(() => {
    const rows = addedAt(step)
    const byArea = {}
    rows.forEach(r => { (byArea[r[0]] ||= []).push(r) })
    const groups = Object.entries(byArea)
      .map(([a, rs]) => ({ area: Number(a), rows: rs }))
      .sort((x, y) => y.rows.length - x.rows.length)
    return { added: rows.length, groups }
  }, [step])

  const open = (area) => {
    if (explorerIndex < 0) return
    explorerHandoff.area = area
    explorerHandoff.start = START_IDS[step]
    onNavigate?.(explorerIndex)
  }

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="Step Up the Ladder"
          before="What Each Tier"
          gradient="Adds"
          sub="Pick a step to see which feature lines become available, grouped by area."
        />

        <div className="flex items-center justify-center gap-3 mb-4">
          {[1, 2, 3].map(t => {
            const on = step === t
            return (
              <button
                key={t}
                onClick={() => setStep(t)}
                className="px-4 py-2 rounded-full text-sm font-bold transition-all flex items-center gap-2"
                style={{
                  backgroundColor: on ? colors[t] : isDark ? 'rgba(255,255,255,0.08)' : 'rgba(16,28,63,0.07)',
                  color: on ? (t === 3 || !isDark ? '#fff' : '#101C3F') : isDark ? 'rgba(255,255,255,0.75)' : '#343741',
                }}
              >
                <span>{TIER_NAMES[t - 1]}<Dagger show={t === 1} /></span>
                <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                <span>{TIER_NAMES[t]}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-baseline justify-center gap-3 mb-3">
              <span className="text-code text-5xl font-bold" style={{ color: colors[step] }}>+{added}</span>
              <span className={`text-sm ${isDark ? 'text-white/65' : 'text-elastic-ink'}`}>
                feature lines in {TIER_NAMES[step]} that {TIER_NAMES[step - 1]} does not include
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 max-h-[46vh] overflow-y-auto pr-1">
              {groups.map(g => (
                <button key={g.area} onClick={() => open(g.area)} className="text-left">
                  <Card isDark={isDark} className="p-3 h-full hover:border-opacity-40 transition-all" style={{ borderLeft: `3px solid ${colors[step]}` }}>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className={`text-sm font-bold leading-tight ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{AREAS[g.area]}</h4>
                      <span className="text-code text-xs font-bold px-2 py-0.5 rounded-md flex-shrink-0"
                        style={{ backgroundColor: `${colors[step]}22`, color: colors[step] }}>+{g.rows.length}</span>
                    </div>
                    <ul className={`mt-2 space-y-1 text-xs ${isDark ? 'text-white/75' : 'text-elastic-ink'}`}>
                      {g.rows.slice(0, CHIPS_PER_CARD).map(r => (
                        <li key={r[2]} className="truncate" title={r[2]}>• {r[2]}</li>
                      ))}
                      {g.rows.length > CHIPS_PER_CARD && (
                        <li className="opacity-60">+ {g.rows.length - CHIPS_PER_CARD} more</li>
                      )}
                    </ul>
                  </Card>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <StandardNote isDark={isDark} className="mt-3" />
      </div>
    </div>
  )
}

export default LadderScene
