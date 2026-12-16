import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faMagnifyingGlassChart, faListCheck, faBrain, faGraduationCap, faHandPointer
} from '@fortawesome/free-solid-svg-icons'

const pillars = [
  {
    icon: faMagnifyingGlassChart,
    color: '#F04E98',
    title: 'It finds problems your alerts miss',
    description: 'It analyzes your logs to detect problems you would otherwise find too late.',
  },
  {
    icon: faListCheck,
    color: '#FEC514',
    title: 'It investigates automatically',
    description: 'It picks up your alerts, including ones other tools post in Slack, and summarizes what happened, the impact, and what to do next.',
  },
  {
    icon: faBrain,
    color: '#48EFCF',
    title: 'It knows your systems',
    description: 'Give it access to your code, runbooks, and other tools, and it investigates like an SRE who knows your environment.',
  },
  {
    icon: faGraduationCap,
    color: '#0B64DD',
    title: 'It learns',
    description: 'After each investigation it saves what worked and which paths were dead ends, so the next one starts further ahead.',
  },
]

function WhatIsNightshiftScene({ onNext, scenes, allScenes, onNavigate, demoUrl }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div className="scene">
      <div className="max-w-5xl mx-auto w-full">
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className={`text-eyebrow text-sm ${isDark ? 'text-elastic-teal' : 'text-elastic-blue'}`}>
            What It Is
          </span>
          <h2 className={`text-headline text-4xl md:text-5xl font-extrabold mt-4 ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>
            An <span className="gradient-text">AI SRE</span> for your production systems
          </h2>
          <p className={`text-paragraph text-base mt-3 max-w-3xl mx-auto ${isDark ? 'text-elastic-light-grey' : 'text-elastic-ink'}`}>
            Elastic nightshift is an AI site reliability engineer in Elastic Observability Serverless. It helps you detect, investigate, and resolve problems in production.
          </p>
          <div className="flex items-center justify-center gap-3 mt-4 flex-wrap">
            {['Tech Preview', 'Observability Serverless', 'Complete tier'].map(b => (
              <span
                key={b}
                className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                  isDark
                    ? 'bg-elastic-yellow/10 border-elastic-yellow/30 text-elastic-yellow'
                    : 'bg-elastic-blue/10 border-elastic-blue/30 text-elastic-blue'
                }`}
              >
                {b}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              className={`p-5 rounded-xl border ${
                isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-elastic-dev-blue/10'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.1 }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${p.color}22` }}
                >
                  <FontAwesomeIcon icon={p.icon} style={{ color: p.color }} />
                </div>
                <div>
                  <h3 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{p.title}</h3>
                  <p className={`text-sm mt-1 ${isDark ? 'text-white/60' : 'text-elastic-ink'}`}>{p.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className={`mt-5 px-6 py-4 rounded-xl border flex items-center gap-4 ${
            isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-elastic-dev-blue/10'
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <FontAwesomeIcon icon={faHandPointer} className={isDark ? 'text-elastic-teal' : 'text-elastic-blue'} />
          <p className={`text-sm ${isDark ? 'text-white/70' : 'text-elastic-ink'}`}>
            <span className={`font-bold ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>You stay in control.</span>{' '}
            It does not change your environment unless you let it run your workflows. You apply or decline each proposed action.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default WhatIsNightshiftScene
