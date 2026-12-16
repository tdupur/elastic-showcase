import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faDatabase, faBrain, faRuler, faWaveSquare, faCodeMerge, faTriangleExclamation,
  faChevronRight, faClock
} from '@fortawesome/free-solid-svg-icons'

const stages = [
  {
    id: 'sources',
    icon: faDatabase,
    color: '#FF957D',
    label: 'Your data',
    sublabel: 'Sources',
    detail: 'You choose the data to watch. A source is an ES|QL query that selects the logs, such as all logs with FROM logs*. Detection starts only when someone with the right privileges selects the data.',
  },
  {
    id: 'learn',
    icon: faBrain,
    color: '#48EFCF',
    label: 'Learn',
    sublabel: 'Knowledge Indicators',
    detail: 'Elastic nightshift samples each source and extracts Knowledge Indicators (KIs): facts such as the language a service is written in and the database it uses.',
  },
  {
    id: 'rules',
    icon: faRuler,
    color: '#0B64DD',
    label: 'Rules',
    sublabel: 'Generated for you',
    detail: 'From the KIs it generates ES|QL rules that look for failure patterns, such as lock timeouts in a database. You do not write them, and you can review or remove noisy rules.',
  },
  {
    id: 'signals',
    icon: faWaveSquare,
    color: '#FEC514',
    label: 'Signals',
    sublabel: 'Match rate changes',
    detail: 'Rules run on a schedule. When the rate at which a rule matches changes significantly, for example a sudden spike, detection records a signal. Signals need no action from you.',
  },
  {
    id: 'discovery',
    icon: faCodeMerge,
    color: '#F04E98',
    label: 'Discovery',
    sublabel: 'Groups and checks',
    detail: 'Discovery reviews related signals together with your KIs and current data, and tests whether they point to a real, current problem.',
  },
  {
    id: 'event',
    icon: faTriangleExclamation,
    color: '#F04E98',
    label: 'Significant event',
    sublabel: 'An alert, with evidence',
    detail: 'When discovery confirms a problem, or cannot rule it out, it opens a significant event with a summary, a severity, and a confidence. It is an alert you can route to your team or investigate automatically.',
  },
]

function DetectionScene({ onNext, scenes, allScenes, onNavigate, demoUrl }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [active, setActive] = useState(0)
  const step = stages[active]

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className={`text-eyebrow text-sm ${isDark ? 'text-elastic-pink' : 'text-elastic-blue'}`}>
            Detection
          </span>
          <h2 className={`text-headline text-4xl md:text-5xl font-extrabold mt-4 ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>
            Find what your alerts <span className="gradient-text">never saw</span>
          </h2>
          <p className={`text-paragraph text-base mt-3 max-w-3xl mx-auto ${isDark ? 'text-elastic-light-grey' : 'text-elastic-ink'}`}>
            Turn detection on once and choose the logs it watches. It learns your system, writes its own rules, and groups related changes into one significant event.
          </p>
        </motion.div>

        {/* Pipeline */}
        <div className="flex items-stretch justify-center mb-4">
          {stages.map((s, i) => {
            const isActive = i === active
            return (
              <div key={s.id} className="flex items-stretch">
                <motion.button
                  onClick={() => setActive(i)}
                  className={`w-36 p-3 rounded-xl border text-center transition-all ${
                    isActive
                      ? 'border-2'
                      : isDark ? 'bg-white/[0.04] border-white/10 hover:border-white/25' : 'bg-white border-elastic-dev-blue/10 hover:border-elastic-dev-blue/30'
                  }`}
                  style={isActive ? { borderColor: s.color, backgroundColor: `${s.color}18` } : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2"
                    style={{ backgroundColor: `${s.color}${isActive ? '33' : '1a'}` }}
                  >
                    <FontAwesomeIcon icon={s.icon} style={{ color: s.color }} />
                  </div>
                  <div className={`font-bold text-sm leading-tight ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{s.label}</div>
                  <div className={`text-xs mt-0.5 ${isDark ? 'text-white/50' : 'text-elastic-ink/70'}`}>{s.sublabel}</div>
                </motion.button>
                {i < stages.length - 1 && (
                  <div className="flex items-center justify-center w-6">
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className={`text-xs ${i < active ? (isDark ? 'text-elastic-teal' : 'text-elastic-blue') : (isDark ? 'text-white/20' : 'text-elastic-dev-blue/20')}`}
                    />
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Stage detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step.id}
              className={`p-5 rounded-xl border ${
                isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-elastic-dev-blue/10'
              }`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className={`font-bold text-lg mb-2 ${isDark ? '' : 'text-elastic-dark-ink'}`} style={isDark ? { color: step.color } : undefined}>{step.label}</h3>
              <p className={`text-sm ${isDark ? 'text-white/70' : 'text-elastic-ink'}`}>{step.detail}</p>
              <div className={`mt-4 pt-3 border-t flex items-start gap-2 text-xs ${
                isDark ? 'border-white/10 text-white/50' : 'border-elastic-dev-blue/10 text-elastic-ink/70'
              }`}>
                <FontAwesomeIcon icon={faClock} className="mt-0.5" />
                <span>
                  First signals appear 40 minutes to about 2.5 hours after you turn it on, while rules warm up. After that, a new problem takes about 10 to 30 minutes to detect.
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Example */}
          <div className={`p-5 rounded-xl border ${
            isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-elastic-dev-blue/10'
          }`}>
            <div className={`text-eyebrow text-xs mb-3 ${isDark ? 'text-elastic-teal' : 'text-elastic-blue'}`}>
              Example: a database starts timing out on locks
            </div>
            <div className="space-y-2">
              {[
                'Rule spike: database lock timeouts',
                'Rule spike: statement timeouts in the service that uses it',
                'Rule spike: slow requests to that service',
              ].map((s, i) => (
                <motion.div
                  key={s}
                  className={`px-3 py-2 rounded-lg text-xs flex items-center gap-2 ${
                    isDark ? 'bg-elastic-yellow/10 text-white/80' : 'bg-elastic-yellow/15 text-elastic-ink'
                  }`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.12 }}
                >
                  <FontAwesomeIcon icon={faWaveSquare} className="text-elastic-yellow" />
                  {s}
                </motion.div>
              ))}
            </div>
            <div className="flex justify-center my-2">
              <FontAwesomeIcon icon={faChevronRight} className={`rotate-90 ${isDark ? 'text-white/30' : 'text-elastic-dev-blue/30'}`} />
            </div>
            <motion.div
              className="px-3 py-3 rounded-lg text-sm font-semibold flex items-center gap-2 border"
              style={{ backgroundColor: '#F04E9818', borderColor: '#F04E9855', color: isDark ? '#fff' : '#1C1E23' }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 }}
            >
              <FontAwesomeIcon icon={faTriangleExclamation} style={{ color: '#F04E98' }} />
              One significant event, with all three signals as its evidence
            </motion.div>
            <p className={`text-xs mt-3 ${isDark ? 'text-white/50' : 'text-elastic-ink/70'}`}>
              Instead of three alerts, you review one problem. Check its confidence and signals before you act on its severity.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetectionScene
