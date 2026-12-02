import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faServer, faCubes, faHeadset, faCheck, faXmark } from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, Card, tierColors } from '../components/ui'

const COLS = [
  {
    icon: faServer, title: 'Elastic Cloud Enterprise (ECE)',
    pitch: 'Run your own Elastic Cloud on bare metal, VMs, or private or public cloud.',
    basic: 'Not included. All 12 ECE capabilities are Enterprise.',
    ent: ['Centrally provision and monitor many clusters', 'Single-click upgrades and scaling', 'Deployment autoscaling', 'Automated periodic snapshots', 'Resource tagging, user and role management', 'Cross-cluster search and replication across installations'],
  },
  {
    icon: faCubes, title: 'Elastic Cloud on Kubernetes (ECK)',
    pitch: 'The Kubernetes operator for the Elastic Stack.',
    basic: 'Deploy the stack, manage multiple clusters, single-command upgrades, default security.',
    ent: ['Autoscaling Elasticsearch and ML nodes', 'Cross-cluster replication and search within or outside Kubernetes', 'Deploy Search and Elastic Maps Server on Kubernetes'],
    note: 'ECE/ECK-billed Enterprise subscriptions must agree to additional terms.',
  },
  {
    icon: faHeadset, title: 'Support',
    pitch: 'The biggest difference for production workloads.',
    basic: 'No paid support included.',
    ent: ['24/7/365 coverage', 'Critical: 1 hour. L2: 4 hours. L3: 1 business day', 'Unlimited incidents and projects', 'Web and phone support', 'Emergency patches', '8 support contacts'],
    note: 'Elastic Certified Professionals can be added as contacts at no extra charge.',
  },
]

function OrchestrationSupportScene() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const c = tierColors(isDark)

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="Enterprise: Orchestration & Support"
          before="Operate It"
          gradient="Like a Platform"
          sub="Running many clusters, on Kubernetes or your own cloud, with a team behind you around the clock."
        />
        <div className="grid grid-cols-3 gap-4">
          {COLS.map((col, i) => (
            <motion.div key={col.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.12 }}>
              <Card isDark={isDark} className="p-5 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${c.ent}22` }}>
                    <FontAwesomeIcon icon={col.icon} style={{ color: c.ent }} />
                  </div>
                  <h3 className={`font-bold text-base leading-tight ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{col.title}</h3>
                </div>
                <p className={`text-xs mb-3 ${isDark ? 'text-white/60' : 'text-elastic-ink'}`}>{col.pitch}</p>
                <div className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: c.basic }}>
                  <FontAwesomeIcon icon={col.basic.startsWith('Not') || col.basic.startsWith('No') ? faXmark : faCheck} className="mr-1.5" />Basic
                </div>
                <p className={`text-xs mb-3 ${isDark ? 'text-white/75' : 'text-elastic-ink'}`}>{col.basic}</p>
                <div className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: c.ent }}>
                  <FontAwesomeIcon icon={faCheck} className="mr-1.5" />Enterprise
                </div>
                <ul className={`space-y-1.5 text-xs flex-1 ${isDark ? 'text-white/85' : 'text-elastic-dark-ink'}`}>
                  {col.ent.map(e => (
                    <li key={e} className="flex gap-2"><span style={{ color: c.ent }}>&bull;</span><span>{e}</span></li>
                  ))}
                </ul>
                {col.note && <p className={`text-[11px] mt-3 ${isDark ? 'text-white/40' : 'text-elastic-ink/60'}`}>{col.note}</p>}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default OrchestrationSupportScene
