import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faDatabase, faCloud, faCodeBranch, faPlug, faHashtag, faCheck, faXmark, faTriangleExclamation
} from '@fortawesome/free-solid-svg-icons'

const connectors = [
  {
    icon: faDatabase,
    color: '#48EFCF',
    title: 'Local Elasticsearch',
    description: 'Created for you when you enable it. Reads logs-*, metrics-*, and traces-* in the same project.',
  },
  {
    icon: faCloud,
    color: '#0B64DD',
    title: 'External Elasticsearch',
    description: 'Reach another project or cluster over the network with a read-only API key.',
  },
  {
    icon: faCodeBranch,
    color: '#FF957D',
    title: 'GitHub',
    description: 'Read code, configuration, Helm charts, runbooks, and recent changes. Repositories are not copied or indexed.',
  },
  {
    icon: faPlug,
    color: '#FEC514',
    title: 'HTTP',
    description: 'Reach any other tool with an HTTP API, and describe the API in custom context.',
  },
  {
    icon: faHashtag,
    color: '#F04E98',
    title: 'Slack',
    description: 'Mention @Elastic in a channel for answers in the thread, and post automation results to a channel.',
  },
]

// detection / investigation: 'yes' | 'no' | 'care'
const deployments = [
  {
    where: 'A single Serverless project',
    detection: 'yes',
    investigation: 'yes',
    how: 'Local Elasticsearch connector, created for you',
    best: false,
  },
  {
    where: 'Serverless projects linked by cross-project search',
    detection: 'yes',
    investigation: 'yes',
    how: 'External Elasticsearch connector with an Elastic Cloud API key',
    best: true,
  },
  {
    where: 'An Elastic Cloud Hosted deployment',
    detection: 'no',
    investigation: 'yes',
    how: 'External Elasticsearch connector with a read-only API key',
    best: false,
  },
  {
    where: 'A self-managed cluster',
    detection: 'no',
    investigation: 'care',
    how: 'External Elasticsearch connector to a public, secured endpoint',
    best: false,
  },
]

function Mark({ value, isDark }) {
  if (value === 'yes') {
    return <span className={`inline-flex items-center gap-1.5 font-semibold ${isDark ? 'text-elastic-teal' : 'text-elastic-blue'}`}><FontAwesomeIcon icon={faCheck} /> Yes</span>
  }
  if (value === 'care') {
    return <span className={`inline-flex items-center gap-1.5 font-semibold ${isDark ? 'text-elastic-yellow' : 'text-elastic-dark-ink'}`}><FontAwesomeIcon icon={faTriangleExclamation} className="text-elastic-yellow" /> With care</span>
  }
  return <span className={`inline-flex items-center gap-1.5 font-semibold ${isDark ? 'text-white/40' : 'text-elastic-dev-blue/40'}`}><FontAwesomeIcon icon={faXmark} /> No</span>
}

function ConnectScene({ onNext, scenes, allScenes, onNavigate, demoUrl }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [tab, setTab] = useState('connectors')

  const tabs = [
    { id: 'connectors', label: 'Connect data and tools' },
    { id: 'where', label: 'Where your data lives' },
  ]

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className={`text-eyebrow text-sm ${isDark ? 'text-elastic-teal' : 'text-elastic-blue'}`}>
            Integrations
          </span>
          <h2 className={`text-headline text-4xl md:text-5xl font-extrabold mt-4 ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>
            Connect your <span className="gradient-text">data and tools</span>
          </h2>
          <p className={`text-paragraph text-base mt-3 max-w-3xl mx-auto ${isDark ? 'text-elastic-light-grey' : 'text-elastic-ink'}`}>
            It always runs in an Elastic Observability Serverless project. What it can do depends on where your data lives.
          </p>
        </motion.div>

        <div className="flex justify-center gap-2 mb-5">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                tab === t.id
                  ? isDark ? 'bg-elastic-teal text-elastic-dev-blue' : 'bg-elastic-blue text-white'
                  : isDark ? 'bg-white/10 text-white/60 hover:bg-white/20' : 'bg-elastic-dev-blue/10 text-elastic-dev-blue/60 hover:bg-elastic-dev-blue/20'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {tab === 'connectors' ? (
            <motion.div
              key="connectors"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="grid grid-cols-3 gap-4">
                {connectors.map(c => (
                  <div
                    key={c.title}
                    className={`p-5 rounded-xl border ${
                      isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-elastic-dev-blue/10'
                    }`}
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-3"
                      style={{ backgroundColor: `${c.color}22` }}
                    >
                      <FontAwesomeIcon icon={c.icon} style={{ color: c.color }} />
                    </div>
                    <h3 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{c.title}</h3>
                    <p className={`text-sm mt-1 ${isDark ? 'text-white/60' : 'text-elastic-ink'}`}>{c.description}</p>
                  </div>
                ))}
                <div
                  className={`p-5 rounded-xl border flex items-center ${
                    isDark ? 'bg-elastic-teal/10 border-elastic-teal/30' : 'bg-elastic-blue/10 border-elastic-blue/30'
                  }`}
                >
                  <p className={`text-sm ${isDark ? 'text-white/80' : 'text-elastic-ink'}`}>
                    <span className="font-bold">Least privilege by design.</span> Give every connector read-only credentials, such as a read-only API key and a read-only GitHub token.
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="where"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className={`rounded-xl border overflow-hidden ${
                isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-elastic-dev-blue/10'
              }`}
            >
              <div className={`grid grid-cols-12 gap-4 px-5 py-3 text-eyebrow text-xs ${
                isDark ? 'text-white/50 bg-white/5' : 'text-elastic-dev-blue/60 bg-elastic-dev-blue/5'
              }`}>
                <div className="col-span-4">Where your data lives</div>
                <div className="col-span-2">Detection</div>
                <div className="col-span-2">Investigation</div>
                <div className="col-span-4">How investigations reach it</div>
              </div>
              {deployments.map(d => (
                <div
                  key={d.where}
                  className={`grid grid-cols-12 gap-4 px-5 py-4 text-sm items-center border-t ${
                    isDark ? 'border-white/10' : 'border-elastic-dev-blue/10'
                  }`}
                >
                  <div className="col-span-4">
                    <div className={`font-semibold ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{d.where}</div>
                    {d.best && (
                      <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full ${
                        isDark ? 'bg-elastic-teal/15 text-elastic-teal' : 'bg-elastic-blue/10 text-elastic-blue'
                      }`}>
                        Recommended for data in more than one place
                      </span>
                    )}
                  </div>
                  <div className="col-span-2"><Mark value={d.detection} isDark={isDark} /></div>
                  <div className="col-span-2"><Mark value={d.investigation} isDark={isDark} /></div>
                  <div className={`col-span-4 ${isDark ? 'text-white/60' : 'text-elastic-ink'}`}>{d.how}</div>
                </div>
              ))}
              <div className={`px-5 py-3 text-xs border-t ${
                isDark ? 'border-white/10 text-white/50' : 'border-elastic-dev-blue/10 text-elastic-ink/70'
              }`}>
                For the best results, keep your data in Serverless, in the project or in projects linked to it. A self-managed cluster must be reachable over the internet; mTLS and private connectivity such as AWS PrivateLink are not supported.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default ConnectScene
