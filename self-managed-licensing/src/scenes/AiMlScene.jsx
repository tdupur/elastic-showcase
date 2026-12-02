import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRobot, faBrain, faWaveSquare } from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, Card, Chip, tierColors } from '../components/ui'

const TABS = [
  {
    id: 'agents', label: 'Agents & Assistants', icon: faRobot,
    pitch: 'Build AI agents on your own data and put an assistant in front of every team.',
    basic: ['Vector search', 'Similarity functions for vectors', 'kNN and standard retrievers', 'AI ecosystem client integrations'],
    groups: [
      { title: 'Agent Builder', items: ['Native chat agent in Kibana', 'Built-in and custom tools', 'Custom agent creation', 'External integration: API, MCP, A2A'] },
      { title: 'Assistants & automation', items: ['Elastic AI Assistant', 'Elastic Workflows', 'Playground', 'Agent Builder for Security'] },
    ],
  },
  {
    id: 'search-ai', label: 'Search AI', icon: faBrain,
    pitch: 'Semantic and hybrid search, ranking and inference built in, with no separate model stack to run.',
    basic: ['Vector search', 'Retrievers: standard, kNN, pinned, rescorer', 'Synonym management', 'Language identification'],
    groups: [
      { title: 'Models & inference', items: ['ELSER (packaged for ML nodes)', 'e5 (packaged for ML nodes)', 'Elastic Rerank', 'Inference API: Elastic, third-party and self-hosted providers', 'Elastic Inference Service*', 'Third-party model management'] },
      { title: 'Relevance & scale', items: ['Reciprocal Rank Fusion (hybrid)', 'Retrievers: linear, rule, RRF, re-ranker', 'Query Rules', 'Learning to Rank', 'DiskBBQ', 'Rank Vectors (MaxSim)', 'GPU vector indexing'] },
    ],
    foot: '* Elastic Inference Service has additional usage charges.',
  },
  {
    id: 'ml', label: 'Machine Learning & AIOps', icon: faWaveSquare,
    pitch: 'Find the problem before users do: anomalies, forecasts and root-cause hints without writing models.',
    basic: ['Data Visualizer', 'File upload wizard'],
    groups: [
      { title: 'Anomaly detection', items: ['Single and multi-metric', 'Population and entity analysis', 'Rare analysis', 'Log message categorization', 'Forecasting', 'Root cause indication'] },
      { title: 'AIOps & analysis', items: ['Explain log rate spikes', 'Log Pattern Analysis', 'Change Point Detection', 'Data drift'] },
      { title: 'Data frame analytics', items: ['Outlier detection', 'Regression', 'Classification', 'Feature importance'] },
    ],
  },
]

function AiMlScene() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const c = tierColors(isDark)
  const [tab, setTab] = useState('agents')
  const active = TABS.find(t => t.id === tab)

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="Enterprise: AI, ML & Agents"
          before="The AI Layer Is"
          gradient="Enterprise"
          sub="Basic gives you the vector search foundation. The models, agents and ML jobs on top are Enterprise."
        />

        <div className="flex justify-center gap-2 mb-4">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all"
              style={{
                backgroundColor: tab === t.id ? c.ent : isDark ? 'rgba(255,255,255,0.08)' : 'rgba(16,28,63,0.07)',
                color: tab === t.id ? '#fff' : isDark ? 'rgba(255,255,255,0.75)' : '#343741',
              }}
            >
              <FontAwesomeIcon icon={t.icon} />{t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={active.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <p className={`text-center text-base mb-4 ${isDark ? 'text-elastic-light-grey' : 'text-elastic-ink'}`}>{active.pitch}</p>

            <div className="grid grid-cols-[1fr_2.6fr] gap-4">
              <Card isDark={isDark} className="p-4">
                <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: c.basic }}>In Basic (free)</div>
                <div className="flex flex-wrap gap-1.5">
                  {active.basic.map(b => <Chip key={b} isDark={isDark} tier="basic">{b}</Chip>)}
                </div>
              </Card>
              <Card isDark={isDark} className="p-4" style={{ borderColor: `${c.ent}66` }}>
                <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: c.ent }}>Enterprise adds</div>
                <div className={`grid gap-4 ${active.groups.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
                  {active.groups.map(g => (
                    <div key={g.title}>
                      <h4 className={`text-sm font-bold mb-2 ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{g.title}</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {g.items.map(it => <Chip key={it} isDark={isDark} tier="ent">{it}</Chip>)}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
            {active.foot && <p className={`text-xs mt-3 text-center ${isDark ? 'text-white/40' : 'text-elastic-ink/60'}`}>{active.foot}</p>}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default AiMlScene
