import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faMagnifyingGlass, faDatabase, faLock, faPlug, faChartLine,
  faShieldHalved, faChartPie, faHeartPulse,
} from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, Card, tierColors } from '../components/ui'

const TILES = [
  { icon: faMagnifyingGlass, title: 'Search & Analytics',
    items: ['Relevance scoring, highlighting, suggestions', 'Vector search and kNN retrievers', 'ES|QL incl. lookup joins, EQL, SQL', 'Aggregations and Query DSL'] },
  { icon: faDatabase, title: 'Data Management',
    items: ['Index lifecycle management', 'Data streams and data tiers', 'Snapshot/restore and lifecycle', 'Rollups, downsampling, transforms'] },
  { icon: faLock, title: 'Core Security',
    items: ['Encrypted communications (TLS)', 'Role-based access control', 'Kibana Spaces and feature controls', 'API keys, native and file auth'] },
  { icon: faPlug, title: 'Ingest',
    items: ['Elastic Agent and Fleet Server', 'Beats and Logstash', '19 data source integrations', 'Elastic Common Schema'] },
  { icon: faChartPie, title: 'Visualize & Explore',
    items: ['Dashboards, Lens, Vega, maps', 'Discover and Console', 'Embeddable dashboards', 'CSV exports and saved queries'] },
  { icon: faChartLine, title: 'Observability',
    items: ['8 APM agents', 'Logs and metrics', 'Synthetic monitoring, private locations', 'LLM Observability'] },
  { icon: faShieldHalved, title: 'Security Basics',
    items: ['SIEM and XDR', 'Detection engine, prebuilt rules', 'Malware prevention', 'Timeline, cases, Osquery'] },
  { icon: faHeartPulse, title: 'Run & Monitor',
    items: ['Clustering and high availability', 'Stack monitoring', 'AutoOps via Cloud Connect', 'Case management and alert noise reduction'] },
]

function FreeBasicScene() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const c = tierColors(isDark).basic

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="Free and Open (Basic)"
          before="A Lot More Than"
          gradient="You'd Expect"
          after="for Free"
          sub="Basic is a real platform, not a trial. Most teams can build, search, observe and run basic security on it."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {TILES.map((t, i) => (
            <motion.div key={t.title} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.06 }}>
              <Card isDark={isDark} className="p-4 h-full">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${c}22` }}>
                    <FontAwesomeIcon icon={t.icon} style={{ color: c }} />
                  </div>
                  <h3 className={`font-bold text-sm ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{t.title}</h3>
                </div>
                <ul className={`space-y-1.5 text-xs ${isDark ? 'text-white/75' : 'text-elastic-ink'}`}>
                  {t.items.map(it => (
                    <li key={it} className="flex gap-2"><span style={{ color: c }}>&bull;</span><span>{it}</span></li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>

        <p className={`text-xs mt-4 text-center ${isDark ? 'text-white/40' : 'text-elastic-ink/60'}`}>
          Basic is available under the Elastic License; select features are also under SSPL or Apache 2.0. See the licensing FAQ.
        </p>
      </div>
    </div>
  )
}

export default FreeBasicScene
