import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBellSlash, faPuzzlePiece, faBookOpen, faRotateLeft, faArrowRight
} from '@fortawesome/free-solid-svg-icons'

const problems = [
  {
    icon: faBellSlash,
    color: '#F04E98',
    title: 'Alerts only catch what you predicted',
    description: 'Rules cover the failures you thought of in advance. The ones you did not think of surface late, often when users report them.',
  },
  {
    icon: faPuzzlePiece,
    color: '#FEC514',
    title: 'Triage is manual detective work',
    description: 'When an alert fires, someone pieces together what changed from dashboards, logs, and traces before the real investigation starts.',
  },
  {
    icon: faBookOpen,
    color: '#FF957D',
    title: 'Context lives everywhere else',
    description: 'The answer is often in the code, a runbook, or another tool. Telemetry shows what is wrong; it rarely shows why.',
  },
  {
    icon: faRotateLeft,
    color: '#0B64DD',
    title: 'Every incident starts from zero',
    description: 'What worked, and which paths were dead ends, usually stays in someone’s head instead of helping the next investigation.',
  },
]

function ChallengeScene({ onNext, scenes, allScenes, onNavigate, demoUrl }) {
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
          <span className={`text-eyebrow text-sm ${isDark ? 'text-elastic-pink' : 'text-elastic-blue'}`}>
            The Problem
          </span>
          <h2 className={`text-headline text-4xl md:text-5xl font-extrabold mt-4 ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>
            Finding the problem is only <span className="gradient-text">half the job</span>
          </h2>
          <p className={`text-paragraph text-base mt-3 max-w-2xl mx-auto ${isDark ? 'text-elastic-light-grey' : 'text-elastic-ink'}`}>
            Production teams spend their best hours on the first pass: noticing something is wrong, then working out why.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {problems.map((p, i) => (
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
          className={`mt-5 px-6 py-4 rounded-xl border flex items-center justify-center gap-3 text-center ${
            isDark ? 'bg-elastic-teal/10 border-elastic-teal/30' : 'bg-elastic-blue/10 border-elastic-blue/30'
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <span className={`font-semibold ${isDark ? 'text-elastic-teal' : 'text-elastic-blue'}`}>
            What if an AI SRE did the first pass, and your team made the call?
          </span>
          <FontAwesomeIcon icon={faArrowRight} className={isDark ? 'text-elastic-teal' : 'text-elastic-blue'} />
        </motion.div>
      </div>
    </div>
  )
}

export default ChallengeScene
