import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faIdBadge, faClipboardCheck, faLandmark, faGlobe, faCoins,
  faRobot, faShieldVirus, faWaveSquare, faHeadset, faArrowRight, faQuoteLeft,
} from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, Card, tierColors } from '../components/ui'

const TRIGGERS = [
  { icon: faIdBadge, say: '"Everyone logs in through Okta or Active Directory."', ent: 'SSO (SAML, OIDC, Kerberos, JWT), LDAP, PKI, Active Directory' },
  { icon: faClipboardCheck, say: '"Auditors want to know who accessed what."', ent: 'Elasticsearch and Kibana audit logging, field- and document-level security' },
  { icon: faLandmark, say: '"We have to meet FIPS or strict compliance rules."', ent: 'FIPS 140-3 / 140-2 mode, encryption at rest support, IP filtering' },
  { icon: faGlobe, say: '"We need a second region or a DR copy of our data."', ent: 'Cross-cluster replication, API-key cross-cluster search, cross-cluster ES|QL' },
  { icon: faCoins, say: '"Our log storage bill keeps growing."', ent: 'Searchable snapshots, synthetic _source (8.17+), log pattern compression' },
  { icon: faRobot, say: '"We want RAG, semantic search or AI agents on our data."', ent: 'Agent Builder, ELSER, e5, Elastic Rerank, Inference API, hybrid search with RRF' },
  { icon: faShieldVirus, say: '"Our SOC needs to stop ransomware and respond on the endpoint."', ent: 'Ransomware and memory threat protection, host isolation, response console, Attack Discovery' },
  { icon: faWaveSquare, say: '"We want to catch problems before customers do."', ent: 'ML anomaly detection, forecasting, change point detection, SLOs' },
  { icon: faHeadset, say: '"This is business-critical. We need someone on call."', ent: '24/7/365 support, 1-hour critical response, emergency patches' },
]

function TriggersScene() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const c = tierColors(isDark)

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="Discovery Triggers"
          before="Listen For These,"
          gradient="Then Position Enterprise"
          sub="When a customer says one of these, they have outgrown Basic."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {TRIGGERS.map((t, i) => (
            <motion.div key={t.say} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 + i * 0.05 }}>
              <Card isDark={isDark} className="p-4 h-full">
                <div className="flex gap-3 items-start">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${c.ent}22` }}>
                    <FontAwesomeIcon icon={t.icon} style={{ color: c.ent }} />
                  </div>
                  <p className={`text-sm font-semibold italic leading-snug ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>
                    <FontAwesomeIcon icon={faQuoteLeft} className="mr-1.5 text-[10px] opacity-40" />{t.say.replace(/"/g, '')}
                  </p>
                </div>
                <div className={`mt-3 pt-3 border-t flex gap-2 text-xs ${isDark ? 'border-white/10 text-white/75' : 'border-elastic-dev-blue/10 text-elastic-ink'}`}>
                  <FontAwesomeIcon icon={faArrowRight} className="mt-0.5 flex-shrink-0" style={{ color: c.ent }} />
                  <span>{t.ent}</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <p className={`text-sm mt-4 text-center ${isDark ? 'text-elastic-light-grey' : 'text-elastic-ink'}`}>
          <span className="font-semibold" style={{ color: c.basic }}>Basic is plenty when</span> one team needs core search, logging or SIEM
          basics, and nobody is asking about SSO, audit, DR, AI or support.
        </p>
      </div>
    </div>
  )
}

export default TriggersScene
