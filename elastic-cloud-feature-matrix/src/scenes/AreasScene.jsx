import { motion } from 'framer-motion'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAngleRight } from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, Card, StandardNote, Dagger, tierColors } from '../components/ui'
import { TIER_NAMES, areaStats, explorerHandoff } from '../data/stats'

const GRID = 'grid grid-cols-[minmax(190px,1.3fr)_repeat(4,minmax(0,1fr))_20px] gap-4'

function AreasScene({ onNavigate, scenes }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const colors = tierColors(isDark)
  const [hover, setHover] = useState(-1)

  const explorerIndex = scenes?.findIndex(s => s.id === 'explorer') ?? -1

  const open = (area) => {
    if (explorerIndex < 0) return
    explorerHandoff.area = area
    explorerHandoff.start = 'all'
    onNavigate?.(explorerIndex)
  }

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="At a Glance"
          before="How Much Is Included,"
          gradient="Area by Area"
          sub="Each bar shows the share of that area's feature lines included in the tier. Select an area to see every line."
        />

        <Card isDark={isDark} className="overflow-hidden">
          <div className={`${GRID} px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider ${isDark ? 'bg-white/[0.04] text-white/60' : 'bg-elastic-dev-blue/[0.04] text-elastic-ink'}`}>
            <span>Area</span>
            {TIER_NAMES.map((n, t) => (
              <span key={n} className="text-center" style={{ color: colors[t] }}>{n}<Dagger show={t === 0} /></span>
            ))}
            <span />
          </div>
          {areaStats.map((a, i) => (
            <motion.button
              key={a.name}
              onClick={() => open(a.index)}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(-1)}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + i * 0.03 }}
              className={`${GRID} w-full text-left px-4 py-[7px] items-center border-t transition-colors ${
                isDark ? 'border-white/5' : 'border-elastic-dev-blue/5'
              } ${hover === i ? (isDark ? 'bg-white/[0.06]' : 'bg-elastic-blue/[0.06]') : ''}`}
            >
              <span className={`text-sm font-semibold leading-tight ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>
                {a.name}
                <span className={`ml-2 text-[11px] font-normal ${isDark ? 'text-white/40' : 'text-elastic-ink/55'}`}>{a.total} lines</span>
              </span>
              {a.per.map((n, t) => (
                <span key={t} className="flex items-center gap-2">
                  <span className={`flex-1 h-2 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-elastic-dev-blue/10'}`}>
                    <motion.span
                      className="block h-full rounded-full"
                      style={{ backgroundColor: colors[t], opacity: t === 0 ? 0.65 : 1 }}
                      initial={{ width: 0 }}
                      animate={{ width: `${(n / a.total) * 100}%` }}
                      transition={{ delay: 0.2 + i * 0.03, duration: 0.6 }}
                    />
                  </span>
                  <span className={`text-code text-[11px] w-7 text-right ${isDark ? 'text-white/70' : 'text-elastic-ink'}`}>{n}</span>
                </span>
              ))}
              <FontAwesomeIcon icon={faAngleRight} className={`text-xs ${isDark ? 'text-white/30' : 'text-elastic-ink/40'}`} />
            </motion.button>
          ))}
        </Card>

        <StandardNote isDark={isDark} className="mt-3" />
      </div>
    </div>
  )
}

export default AreasScene
