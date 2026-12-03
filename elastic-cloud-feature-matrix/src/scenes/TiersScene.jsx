import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck, faMinus, faHeadset, faClock, faUsers, faGaugeHigh } from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, Card, StandardNote, Dagger, tierColors } from '../components/ui'
import { TIER_NAMES, SUPPORT_LEVELS, TOTAL, tierCounts, supportRow, findRow, addedAt } from '../data/stats'

function TiersScene() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const colors = tierColors(isDark)
  const coverage = supportRow('Support coverage')[1]
  const contacts = supportRow('Support contacts')[1]
  const sla = findRow('99.95 % Monthly Uptime SLA')[3]

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="Elastic Cloud Managed Service"
          before="Four Tiers,"
          gradient="One Platform"
          sub={`Every tier runs the same managed Elasticsearch and Kibana on AWS, Azure, or Google Cloud. What changes is how many of the ${TOTAL} feature lines are included.`}
        />

        <div className="grid grid-cols-4 gap-4">
          {TIER_NAMES.map((name, t) => {
            const pct = Math.round((tierCounts[t] / TOTAL) * 100)
            const added = t > 0 ? addedAt(t).length : null
            const muted = t === 0
            const rows = [
              { icon: faHeadset, text: `${SUPPORT_LEVELS[t]} support` },
              { icon: faClock, text: coverage[t] ? `${coverage[t]}` : 'Ticket-based support' },
              { icon: faUsers, text: `${contacts[t]} support contacts` },
              { icon: faGaugeHigh, text: sla[t] === 1 ? '99.95% monthly uptime SLA' : 'No uptime SLA', off: sla[t] !== 1 },
            ]
            return (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + t * 0.1 }}
              >
                <Card isDark={isDark} className={`p-5 h-full ${muted ? 'opacity-80' : ''}`} style={{ borderTop: `3px solid ${colors[t]}` }}>
                  <h3 className="text-xl font-extrabold" style={{ color: colors[t] }}>
                    {name}<Dagger show={muted} />
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className={`text-code text-5xl font-bold ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{tierCounts[t]}</span>
                    <span className={`text-xs ${isDark ? 'text-white/55' : 'text-elastic-ink/70'}`}>of {TOTAL} feature lines</span>
                  </div>
                  <div className={`h-2 rounded-full mt-2 overflow-hidden ${isDark ? 'bg-white/10' : 'bg-elastic-dev-blue/10'}`}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: colors[t] }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.4 + t * 0.1, duration: 0.8 }}
                    />
                  </div>
                  <p className={`text-xs mt-2 h-4 ${isDark ? 'text-white/55' : 'text-elastic-ink/70'}`}>
                    {added === null ? 'Baseline for comparison' : `+${added} over ${TIER_NAMES[t - 1]}`}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {rows.map(r => (
                      <li key={r.text} className={`flex items-center gap-2.5 text-sm ${r.off ? (isDark ? 'text-white/35' : 'text-elastic-ink/40') : (isDark ? 'text-white/90' : 'text-elastic-dark-ink')}`}>
                        <FontAwesomeIcon icon={r.off ? faMinus : r.icon} className="w-4 text-xs" style={{ color: r.off ? undefined : colors[t] }} />
                        {r.text}
                      </li>
                    ))}
                    <li className={`flex items-center gap-2.5 text-sm ${isDark ? 'text-white/90' : 'text-elastic-dark-ink'}`}>
                      <FontAwesomeIcon icon={faCheck} className="w-4 text-xs" style={{ color: colors[t] }} />
                      Managed on AWS, Azure, Google Cloud
                    </li>
                  </ul>
                </Card>
              </motion.div>
            )
          })}
        </div>

        <StandardNote isDark={isDark} className="mt-5" />
      </div>
    </div>
  )
}

export default TiersScene
