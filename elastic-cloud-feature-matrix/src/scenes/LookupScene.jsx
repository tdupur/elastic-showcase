import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, Card, tierColors } from '../components/ui'
import { findRow, firstTier } from '../data/stats'

// label shown on slide -> exact feature line name on elastic.co/subscriptions/cloud.
// The tier each one starts at is computed from the data, not typed in.
const PICKS = [
  ['PDF and PNG reports', 'PDF and PNG reports'],
  ['Alerting connectors: email, webhook, Jira, Slack, PagerDuty', 'Connectors (Actions) (e.g., email, webhook, Jira, Jira service management, MS Teams, PagerDuty, Slack, Tines, Torq, Swimlane, D3 Security, xMatters)'],
  ['Custom plugins', 'Custom plugins'],
  ['Custom banners', 'Custom banners'],
  ['Tamper protection', 'Tamper protection'],
  ['Geoshape aggregations', 'Geoshape aggregations'],

  ['SSO: SAML, OpenID Connect, Kerberos, JWT', 'Single sign-on (SAML, OpenID Connect, Kerberos, JWT)'],
  ['Field- and document-level security', 'Field- and document-level security'],
  ['99.95% monthly uptime SLA', '99.95 % Monthly Uptime SLA'],
  ['Anomaly detection (single and multi-metric)', 'Single metric and multi-metric'],
  ['Service Level Objectives (SLOs)', 'Service Level Objectives (SLOs)'],
  ['ELSER sparse embeddings on ML nodes', 'Elastic Learned Sparse Encoder (ELSER) - packaged for ML nodes'],
  ['Ransomware prevention', 'Ransomware prevention'],

  ['Cloud SAML single sign-on (SSO)', 'Elastic Cloud SAML single sign-on (SSO)'],
  ['Customer-managed encryption keys (AWS KMS)', 'Encryption at rest with AWS KMS keys'],
  ['Searchable snapshots and frozen tier', 'Searchable snapshots'],
  ['Cross-region cross-cluster replication', 'Cross-region cross-cluster replication'],
  ['Elastic Rerank and Elastic Inference Service', 'Elastic Rerank'],
  ['Agent Builder: chat agent in Kibana', 'Native chat agent in Kibana'],
  ['Elastic Workflows', 'Elastic Workflows'],
  ['Attack Discovery', 'Attack Discovery'],
]

const EVERY_TIER = [
  'Role-based access control', 'Kibana Spaces', 'Vector search', 'ES|QL', 'Runtime fields',
  'Case Management', 'Universal Profiling', 'LLM Observability',
]

const COLUMNS = [
  { tier: 1, title: 'Starts at Gold' },
  { tier: 2, title: 'Starts at Platinum' },
  { tier: 3, title: 'Starts at Enterprise' },
]

function LookupScene() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const colors = tierColors(isDark)

  const picks = PICKS
    .map(([label, name]) => {
      const row = findRow(name)
      return row ? { label, tier: firstTier(row) } : null
    })
    .filter(Boolean)

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="Quick Lookup"
          before="Where Does a Feature"
          gradient="Start?"
          sub="Popular capabilities, placed at the first tier that includes them. Everything listed stays included in the tiers above it."
        />

        <div className="grid grid-cols-3 gap-4">
          {COLUMNS.map((col, ci) => (
            <motion.div key={col.tier} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + ci * 0.1 }}>
              <Card isDark={isDark} className="p-4 h-full" style={{ borderTop: `3px solid ${colors[col.tier]}` }}>
                <h3 className="text-lg font-extrabold mb-3" style={{ color: colors[col.tier] }}>{col.title}</h3>
                <ul className="space-y-2.5">
                  {picks.filter(p => p.tier === col.tier).map(p => (
                    <li key={p.label} className={`flex items-start gap-2.5 text-sm leading-snug ${isDark ? 'text-white/90' : 'text-elastic-dark-ink'}`}>
                      <FontAwesomeIcon icon={faCheck} className="text-xs mt-1 flex-shrink-0" style={{ color: colors[col.tier] }} />
                      {p.label}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-4">
          <Card isDark={isDark} className="px-4 py-3 flex items-center gap-3 flex-wrap">
            <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-white/60' : 'text-elastic-ink'}`}>In every tier</span>
            {EVERY_TIER.map(f => (
              <span key={f} className={`text-xs px-2.5 py-1 rounded-md ${isDark ? 'bg-white/[0.07] text-white/85' : 'bg-elastic-dev-blue/[0.06] text-elastic-dark-ink'}`}>{f}</span>
            ))}
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default LookupScene
