import { faGlobe, faBoxArchive, faScaleBalanced, faBell, faTable, faEye } from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, CompareRows, Footnote } from '../components/ui'

const ROWS = [
  { need: 'Multi-cluster and disaster recovery', icon: faGlobe,
    basic: ['Clustering and high availability', 'Cross-cluster search (certificate-based, _search only)'],
    ent: ['Cross-cluster replication', 'Cross-cluster search with API keys, incl. ES|QL', 'Cross-cluster ES|QL'],
    note: 'Cross-cluster operations require the same subscription tier on all involved clusters.' },
  { need: 'Cheaper long-term storage', icon: faBoxArchive,
    basic: ['Data tiers', 'Index lifecycle management', 'Snapshot lifecycle management', 'Downsampling'],
    ent: ['Searchable snapshots', 'Snapshot as simple archives', 'Snapshot-based peer recoveries'] },
  { need: 'Leaner log and metric storage', icon: faTable,
    basic: ['Data streams', 'Columnar indices (tech preview)'],
    ent: ['Synthetic _source (8.17+)', 'Pattern-based compression for logs', 'Custom routing for logsdb', 'Synthetic columnar _source (tech preview)'] },
  { need: 'Balanced clusters', icon: faScaleBalanced,
    basic: ['Cluster rebalancing'],
    ent: ['Advanced rebalancing based on observed write loads'] },
  { need: 'Alerting that fits ops workflows', icon: faBell,
    basic: ['Noise reduction: snooze, mute, dedupe', 'Case Management', 'Server log and index connectors'],
    ent: ['Watcher', 'Maintenance windows', 'Slack, PagerDuty, ServiceNow, Jira, MS Teams connectors', 'Anomaly detection rules', 'Geofencing rules'] },
  { need: 'BI tools and monitoring depth', icon: faEye,
    basic: ['Full-stack monitoring', 'Automatic stack issue alerts', 'REST APIs, language clients'],
    ent: ['JDBC, ODBC, Tableau connector', 'Multi-stack monitoring', 'Configurable monitoring retention'] },
]

function ResilienceCostScene() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="Enterprise: Resilience, Scale & Cost"
          before="Run It Bigger,"
          gradient="Safer, Cheaper"
          sub="As data grows, Enterprise adds the operational features that keep clusters resilient and storage costs in check."
        />
        <CompareRows isDark={isDark} rows={ROWS} />
        <Footnote isDark={isDark}>Source: elastic.co/subscriptions. Items marked tech preview are labeled that way on the subscriptions page.</Footnote>
      </div>
    </div>
  )
}

export default ResilienceCostScene
