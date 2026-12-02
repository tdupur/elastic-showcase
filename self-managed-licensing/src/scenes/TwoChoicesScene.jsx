import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faCheck, faGift, faBuildingShield, faHeadset, faScaleBalanced, faCoins,
} from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, Card, TierPill, tierColors } from '../components/ui'

const TIERS = [
  {
    key: 'basic',
    icon: faGift,
    pill: 'Free and Open',
    name: 'Basic',
    tagline: 'Start here. A full search, observability and security stack at no license cost.',
    points: [
      'Elasticsearch, Kibana and Integrations',
      'Full-text and vector search, ES|QL, aggregations',
      'Core security: TLS, role-based access, Spaces, API keys',
      'SIEM, XDR basics, APM, logs, metrics, synthetic monitoring',
      'AutoOps for self-managed clusters via Cloud Connect',
    ],
    license: 'Elastic License. Select features also under SSPL or Apache 2.0.',
    support: 'No paid support included',
    supportIcon: faScaleBalanced,
  },
  {
    key: 'ent',
    icon: faBuildingShield,
    pill: 'Enterprise',
    name: 'Enterprise',
    tagline: 'Everything in Basic, plus the features regulated, large-scale and AI-driven teams ask for.',
    points: [
      'SSO, LDAP/AD, audit logging, field and document-level security, FIPS',
      'AI and ML: Agent Builder, ELSER, Inference API, anomaly detection',
      'Cross-cluster replication, searchable snapshots, advanced rebalancing',
      'Security depth: ransomware prevention, Attack Discovery, host isolation',
      'ECK autoscaling for Elasticsearch and ML nodes',
    ],
    license: 'Resource-based pricing: you pay for the data you use.',
    support: '24/7/365 support. Critical issues answered in 1 hour.',
    supportIcon: faHeadset,
  },
]

function TwoChoicesScene() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const colors = tierColors(isDark)

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="The Choice"
          before="Two Choices for"
          gradient="Self-Managed"
          after="Elastic"
          sub="For self-managed Elastic, the choice is simple: run Free and Open (Basic), or subscribe to Enterprise."
        />

        <div className="grid md:grid-cols-2 gap-5">
          {TIERS.map((t, i) => {
            const c = colors[t.key]
            return (
              <motion.div
                key={t.key}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.15 }}
              >
                <Card isDark={isDark} className="p-6 h-full flex flex-col" style={{ borderColor: `${c}66`, borderWidth: 2 }}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${c}22` }}>
                      <FontAwesomeIcon icon={t.icon} style={{ color: c }} className="text-lg" />
                    </div>
                    <div>
                      <TierPill isDark={isDark} tier={t.key}>{t.pill}</TierPill>
                      <h3 className={`text-headline text-2xl font-extrabold mt-1 ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{t.name}</h3>
                    </div>
                  </div>
                  <p className={`text-paragraph text-sm mb-4 ${isDark ? 'text-elastic-light-grey' : 'text-elastic-ink'}`}>{t.tagline}</p>
                  <ul className="space-y-2 mb-4 flex-1">
                    {t.points.map(p => (
                      <li key={p} className={`flex gap-2.5 text-sm ${isDark ? 'text-white/85' : 'text-elastic-dark-ink'}`}>
                        <FontAwesomeIcon icon={faCheck} className="mt-1 text-xs flex-shrink-0" style={{ color: c }} />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <div className={`pt-3 border-t space-y-1.5 text-xs ${isDark ? 'border-white/10 text-white/60' : 'border-elastic-dev-blue/10 text-elastic-ink'}`}>
                    <div className="flex gap-2"><FontAwesomeIcon icon={faCoins} className="mt-0.5" style={{ color: c }} />{t.license}</div>
                    <div className="flex gap-2"><FontAwesomeIcon icon={t.supportIcon} className="mt-0.5" style={{ color: c }} />{t.support}</div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default TwoChoicesScene
