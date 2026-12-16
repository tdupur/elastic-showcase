import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faHandPointer, faBoxOpen, faMicrochip, faDatabase, faSitemap, faGaugeHigh
} from '@fortawesome/free-solid-svg-icons'

const costs = [
  { value: '~$1.50', label: 'A typical investigation', color: '#48EFCF' },
  { value: 'A few $', label: 'Detection, per day', color: '#0B64DD' },
  { value: 'Up to 10', label: 'Investigations started per day by default', color: '#FEC514' },
]

const guardrails = [
  {
    icon: faHandPointer,
    color: '#F04E98',
    title: 'It reads and proposes',
    description: 'It does not change your systems. A person decides whether to apply each proposed action.',
  },
  {
    icon: faSitemap,
    color: '#48EFCF',
    title: 'Check the reasoning',
    description: 'Every explanation it tested is in the hypothesis tree. Conclusions can be wrong, so review before you act.',
  },
  {
    icon: faBoxOpen,
    color: '#FF957D',
    title: 'Code stays yours',
    description: 'Code is cloned into a temporary sandbox and discarded when the investigation ends. It is not copied, synced, or indexed.',
  },
  {
    icon: faDatabase,
    color: '#0B64DD',
    title: 'Data stays in your project',
    description: 'Investigations, Wiki, Memory, and events are stored in your project. Only excerpts sent for analysis go to models.',
  },
  {
    icon: faMicrochip,
    color: '#FEC514',
    title: 'Models run through EIS',
    description: 'Elastic picks and manages the models. You do not set up an LLM connector, and you cannot bring your own model.',
  },
  {
    icon: faGaugeHigh,
    color: '#F04E98',
    title: 'Limits you control',
    description: 'Daily run limits keep spend predictable. Administrators can lower them or pause detection at any time.',
  },
]

function CostTrustScene({ onNext, scenes, allScenes, onNavigate, demoUrl }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className={`text-eyebrow text-sm ${isDark ? 'text-elastic-teal' : 'text-elastic-blue'}`}>
            Cost and Trust
          </span>
          <h2 className={`text-headline text-4xl md:text-5xl font-extrabold mt-4 ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>
            Predictable spend, <span className="gradient-text">you stay in control</span>
          </h2>
          <p className={`text-paragraph text-base mt-3 max-w-3xl mx-auto ${isDark ? 'text-elastic-light-grey' : 'text-elastic-ink'}`}>
            It is billed by the model tokens it uses, through the Elastic Inference Service, and appears on your Elastic Observability Serverless bill.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          {costs.map((c, i) => (
            <motion.div
              key={c.label}
              className={`p-4 rounded-xl border text-center ${
                isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-elastic-dev-blue/10'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
            >
              <div className="text-code text-4xl font-bold" style={{ color: c.color }}>{c.value}</div>
              <div className={`text-sm mt-1 ${isDark ? 'text-white/60' : 'text-elastic-ink'}`}>{c.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4">
          {guardrails.map((g, i) => (
            <motion.div
              key={g.title}
              className={`p-4 rounded-xl border ${
                isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-elastic-dev-blue/10'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.07 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${g.color}22` }}
                >
                  <FontAwesomeIcon icon={g.icon} style={{ color: g.color }} />
                </div>
                <h3 className={`font-bold ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{g.title}</h3>
              </div>
              <p className={`text-sm ${isDark ? 'text-white/60' : 'text-elastic-ink'}`}>{g.description}</p>
            </motion.div>
          ))}
        </div>

        <p className={`text-xs text-center mt-4 ${isDark ? 'text-white/40' : 'text-elastic-ink/60'}`}>
          Cost figures come from Elastic’s testing. Your cost depends on your data and how you use it. Your bill is the source of truth.
        </p>
      </div>
    </div>
  )
}

export default CostTrustScene
