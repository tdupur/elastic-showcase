import { faIdBadge, faUserLock, faClipboardList, faLandmark, faNetworkWired } from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, CompareRows, Footnote } from '../components/ui'

const ROWS = [
  { need: 'Sign in with your identity provider', icon: faIdBadge,
    basic: ['Native and file auth', 'API keys'],
    ent: ['SSO: SAML, OpenID Connect, Kerberos, JWT', 'LDAP, PKI, Active Directory', 'Custom realms', 'Token Service'],
    note: 'LDAP, PKI and Active Directory are not available on Elastic Cloud Enterprise deployments.' },
  { need: 'Control who sees which data', icon: faUserLock,
    basic: ['Role-based access control', 'Kibana Spaces', 'Kibana feature controls'],
    ent: ['Field- and document-level security', 'Attribute-based access control', 'Kibana sub-feature privileges'] },
  { need: 'Prove who did what', icon: faClipboardList,
    basic: ['Encrypted communications'],
    ent: ['Elasticsearch audit logging', 'Kibana audit logging', 'Prelogin access agreement'] },
  { need: 'Meet compliance standards', icon: faLandmark,
    basic: ['Secure settings'],
    ent: ['FIPS 140-3 / 140-2 mode', 'Encryption at rest support', 'IP filtering'] },
  { need: 'Secure multi-cluster setups', icon: faNetworkWired,
    basic: ['Cert-based cross-cluster search'],
    ent: ['Advanced security for remote clusters', 'API-key based cross-cluster', 'Elastic Cloud SAML SSO for Cloud Connected clusters'] },
]

function SecurityGovernanceScene() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="Enterprise: Security & Governance"
          before="Where Security Teams"
          gradient="Say Yes"
          sub="Basic locks the stack down. Enterprise plugs it into your identity, audit and compliance world."
        />
        <CompareRows isDark={isDark} rows={ROWS} />
        <Footnote isDark={isDark}>Source: elastic.co/subscriptions, Elastic Stack security rows.</Footnote>
      </div>
    </div>
  )
}

export default SecurityGovernanceScene
