import { faRobot, faPlug, faFileShield, faFolderTree } from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, CompareRows } from '../components/ui'

const ROWS = [
  { need: 'Collect data', icon: faPlug,
    basic: ['Elastic Agent', 'Beats and Logstash', '19 data source integrations', 'Elastic Common Schema'],
    ent: ['Auto Import'] },
  { need: 'Manage agents at scale', icon: faRobot,
    basic: ['Fleet Server and Fleet app', 'Fleet integrations', 'Selective agent updates, reassignment, unenrollment'],
    ent: ['Scheduled and automatic agent upgrades', 'Per-policy and per-integration output', 'Reusable integration policies', 'Fleet space awareness', 'Fleet multi-cluster and agent migration'] },
  { need: 'Enrich and protect data in flight', icon: faFileShield,
    basic: ['Ingest pipelines', 'Data transforms'],
    ent: ['MaxMind and IPinfo commercial databases', 'Redact processor'] },
  { need: 'Search your business content', icon: faFolderTree,
    basic: ['Connector Framework', 'Connector API'],
    ent: ['30 connectors: SharePoint, Confluence, Jira, Slack, Salesforce, S3, GitHub, Google Drive, MongoDB, MySQL, Oracle, PostgreSQL, ServiceNow, Teams and more', 'Elastic open web crawler'],
    note: 'Content integration updates exclude end-of-life products: Enterprise Search, App Search, Workplace Search, the Elastic web crawler and native connectors.' },
]

function IngestFleetScene() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="Ingest, Fleet & Connectors"
          before="Getting Data In,"
          gradient="Managed at Scale"
          sub="Basic collects data well. Enterprise manages thousands of agents and connects to your business content."
        />
        <CompareRows isDark={isDark} rows={ROWS} />
      </div>
    </div>
  )
}

export default IngestFleetScene
