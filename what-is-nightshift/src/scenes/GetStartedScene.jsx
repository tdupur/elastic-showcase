import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'

const API_KEY_SNIPPET = `POST /_security/api_key
{
  "name": "nightshift-elasticsearch",
  "role_descriptors": {
    "nightshift_local_read": {
      "cluster": [],
      "indices": [{
        "names": ["logs-*", "metrics-*", "traces-*"],
        "privileges": ["read", "view_index_metadata"]
      }]
    }
  }
}`

const steps = [
  {
    id: 'enable',
    label: 'Enable',
    color: '#48EFCF',
    title: 'Enable Elastic nightshift',
    optional: false,
    points: [
      'Open nightshift from the navigation menu or the global search field.',
      'An admin selects Enable Elastic nightshift.',
      'Every investigation runs as a service account, with its own privileges.',
      'No LLM connector needed: it uses the Elastic Inference Service (EIS).',
    ],
  },
  {
    id: 'data',
    label: 'Add data',
    color: '#0B64DD',
    title: 'Choose the data investigations query',
    optional: false,
    points: [
      'Data in this project: a Local Elasticsearch connector is created for you, reading logs-*, metrics-*, and traces-*.',
      'Data in another cluster or project: add an External Elasticsearch connector with a read-only API key, like this one.',
    ],
    code: API_KEY_SNIPPET,
  },
  {
    id: 'github',
    label: 'Connect GitHub',
    color: '#FF957D',
    title: 'Let it read the code behind your services',
    optional: true,
    points: [
      'Telemetry shows what is wrong; your code often shows why.',
      'Use a fine-grained personal access token with read-only access to Contents, Metadata, Pull requests, and Issues.',
      'Select only the repositories it needs. Repositories are never copied or indexed.',
      'You can skip this step and add it later in Settings.',
    ],
  },
  {
    id: 'first',
    label: 'First investigation',
    color: '#F04E98',
    title: 'Try your first investigation',
    optional: false,
    points: [
      'You do not need a problem in mind. It scans recent data and, after a couple of minutes, suggests problems such as an error spike or latency change.',
      'Pick a suggestion and select Investigate, or ask your own question.',
      'Select View hypothesis tree to check every explanation it tested, confirmed or dismissed.',
      'Mark each proposed action as applied, or decline it.',
    ],
  },
  {
    id: 'automation',
    label: 'First automation',
    color: '#FEC514',
    title: 'Create your first automation',
    optional: false,
    points: [
      'Start an investigation each time an alert fires, or on a schedule such as every morning at 09:00.',
      'Choose the trigger Alert triggered, then Any rule, specific rules, or a rule tag.',
      'Optionally post the results to a Slack channel an admin has connected.',
      'It investigates each matching alert, within the daily limits.',
    ],
  },
  {
    id: 'detection',
    label: 'Detection',
    color: '#48EFCF',
    title: 'Turn on detection',
    optional: true,
    points: [
      'Investigations work without it, so turn it on whenever you are ready.',
      'On the Detections page, keep All logs (FROM logs*) selected, or create a narrower source.',
      'Select Enable detection. A Monitoring badge shows it is running.',
      'First signals appear 40 minutes to about 2.5 hours later while rules warm up.',
    ],
  },
]

function GetStartedScene({ onNext, scenes, allScenes, onNavigate, demoUrl }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [active, setActive] = useState(0)
  const step = steps[active]

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className={`text-eyebrow text-sm ${isDark ? 'text-elastic-teal' : 'text-elastic-blue'}`}>
            Get Started
          </span>
          <h2 className={`text-headline text-4xl md:text-5xl font-extrabold mt-4 ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>
            From enable to <span className="gradient-text">first investigation</span>
          </h2>
          <p className={`text-paragraph text-base mt-3 max-w-3xl mx-auto ${isDark ? 'text-elastic-light-grey' : 'text-elastic-ink'}`}>
            You need an Elastic Observability Serverless project on the Complete tier, some logs, metrics, or traces, and an admin to enable it.
          </p>
        </motion.div>

        <div className="grid grid-cols-5 gap-5">
          {/* Step list */}
          <div className="col-span-2 space-y-2">
            {steps.map((s, i) => {
              const isActive = i === active
              return (
                <motion.button
                  key={s.id}
                  onClick={() => setActive(i)}
                  className={`w-full px-4 py-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                    isActive
                      ? 'border-2'
                      : isDark ? 'bg-white/[0.04] border-white/10 hover:border-white/25' : 'bg-white border-elastic-dev-blue/10 hover:border-elastic-dev-blue/30'
                  }`}
                  style={isActive ? { borderColor: s.color, backgroundColor: `${s.color}18` } : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                >
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center text-code text-sm font-bold flex-shrink-0"
                    style={{ backgroundColor: `${s.color}26`, color: s.color }}
                  >
                    {i + 1}
                  </span>
                  <span className={`font-semibold ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{s.label}</span>
                  {s.optional && (
                    <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${
                      isDark ? 'bg-white/10 text-white/50' : 'bg-elastic-dev-blue/10 text-elastic-dev-blue/60'
                    }`}>
                      Optional
                    </span>
                  )}
                </motion.button>
              )
            })}
          </div>

          {/* Detail */}
          <div className="col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.id}
                className={`p-6 rounded-xl border h-full ${
                  isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-elastic-dev-blue/10'
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <h3 className={`font-bold text-xl mb-4 ${isDark ? '' : 'text-elastic-dark-ink'}`} style={isDark ? { color: step.color } : undefined}>{step.title}</h3>
                <ul className="space-y-3">
                  {step.points.map(p => (
                    <li key={p} className={`flex items-start gap-3 text-sm ${isDark ? 'text-white/75' : 'text-elastic-ink'}`}>
                      <FontAwesomeIcon icon={faCircleCheck} className="mt-0.5 flex-shrink-0" style={{ color: step.color }} />
                      {p}
                    </li>
                  ))}
                </ul>
                {step.code && (
                  <pre className={`text-code text-xs mt-4 p-4 rounded-lg overflow-x-auto ${
                    isDark ? 'bg-black/30 text-elastic-teal' : 'bg-elastic-dev-blue/5 text-elastic-dev-blue'
                  }`}>
                    {step.code}
                  </pre>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GetStartedScene
