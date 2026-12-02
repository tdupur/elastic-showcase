import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChartLine, faShieldHalved } from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, Card, Chip, tierColors } from '../components/ui'

const TABS = [
  {
    id: 'obs', label: 'Observability', icon: faChartLine,
    pitch: 'Basic gives you the telemetry pipeline and the screens. Enterprise adds reliability targets, deeper tracing and AI.',
    basic: ['Observability overview', 'User Experience overview', '8 APM agents', 'Logs and metrics', 'Synthetic monitoring: project monitors, private locations, recorder', 'LLM Observability', 'Kibana alerting and actions'],
    groups: [
      { title: 'Reliability & AI', items: ['Service Level Objectives (SLOs)', 'Elastic AI Assistant', 'Elastic Workflows', 'AI-assisted pipelines and parsing with Streams'] },
      { title: 'APM depth', items: ['Service maps', 'Tail-based sampling', 'Correlations', 'Universal Profiling'] },
      { title: 'ML on telemetry', items: ['Machine learning for APM, logs, metrics', 'Log categorization', 'Synthetic _source for logs, metrics, APM'] },
    ],
    foot: 'The managed test execution service is Elastic Cloud only. Self-managed users deploy their own testing nodes with private locations.',
  },
  {
    id: 'sec', label: 'Security', icon: faShieldHalved,
    pitch: 'Basic is a working SIEM and XDR starter. Enterprise adds the advanced endpoint protection, AI and response tooling.',
    basic: ['SIEM and XDR', 'Detection engine and prebuilt rules', 'Malware prevention', 'Timeline event explorer', 'Case management', 'Entity Store', 'Osquery Manager', 'Threat intelligence feeds'],
    groups: [
      { title: 'Advanced endpoint protection', items: ['Ransomware prevention', 'Malicious behavior protection', 'Memory threat protection', 'Tamper protection', 'Device Control', 'Self healing'] },
      { title: 'Respond & investigate', items: ['Host Isolation', 'Interactive response console', 'Response actions on 3rd-party endpoints', 'Attack Discovery', 'Elastic AI Assistant', 'Agent Builder for Security'] },
      { title: 'Posture, entities & integrations', items: ['Cloud and Kubernetes Security Posture Management', 'Entity Analytics', 'Advanced Entity Analytics', 'ML anomaly detection', 'Detection alert suppression', 'SOAR / ITSM: Swimlane, ServiceNow, Jira, IBM Resilient'] },
    ],
  },
]

function SolutionsScene() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const c = tierColors(isDark)
  const [tab, setTab] = useState('obs')
  const active = TABS.find(t => t.id === tab)

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="Solutions"
          before="Observability &"
          gradient="Security"
          after="Compared"
          sub="Same stack, two solution areas. Pick a tab to see what Basic covers and what Enterprise adds."
        />

        <div className="flex justify-center gap-2 mb-4">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all"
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
                <div className="grid grid-cols-3 gap-4">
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

export default SolutionsScene
