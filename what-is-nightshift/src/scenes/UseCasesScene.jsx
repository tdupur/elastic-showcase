import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faMagnifyingGlassChart, faRobot, faBell, faCommentDots, faHashtag, faCodeBranch
} from '@fortawesome/free-solid-svg-icons'

const useCases = [
  {
    icon: faMagnifyingGlassChart,
    color: '#F04E98',
    title: 'Detect problems your alerts miss',
    description: 'Turn on detection, and it analyzes your logs and groups unusual changes into a significant event before your users tell you.',
  },
  {
    icon: faRobot,
    color: '#FEC514',
    title: 'Automatically investigate your alerts',
    description: 'Have an automation pick up each alert when it fires, so a summary of what happened, the impact, and what to do next is ready when you open it.',
  },
  {
    icon: faBell,
    color: '#FF957D',
    title: 'Investigate your alerts',
    description: 'Select Investigate on an alert, instead of piecing together what changed from dashboards and traces.',
  },
  {
    icon: faCommentDots,
    color: '#48EFCF',
    title: 'Investigate anything',
    description: 'Ask a question about your system. It queries your data, tests explanations, and gives you a likely cause with evidence.',
  },
  {
    icon: faHashtag,
    color: '#0B64DD',
    title: 'Investigate in Slack',
    description: 'Mention @Elastic in a channel, and get the answer in the thread instead of copying charts and links.',
  },
  {
    icon: faCodeBranch,
    color: '#F04E98',
    title: 'Set up GitHub',
    description: 'Give it access to your repositories, and it reads the relevant code and pull requests in a temporary sandbox, without copying or indexing them.',
  },
]

function UseCasesScene({ onNext, scenes, allScenes, onNavigate, demoUrl }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className={`text-eyebrow text-sm ${isDark ? 'text-elastic-teal' : 'text-elastic-blue'}`}>
            Use Cases
          </span>
          <h2 className={`text-headline text-4xl md:text-5xl font-extrabold mt-4 ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>
            Start with a question, or let it <span className="gradient-text">start for you</span>
          </h2>
          <p className={`text-paragraph text-base mt-3 max-w-2xl mx-auto ${isDark ? 'text-elastic-light-grey' : 'text-elastic-ink'}`}>
            Pick the use case that fits your goal, from asking about one problem to having every alert investigated before you look at it.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 gap-4">
          {useCases.map((u, i) => (
            <motion.div
              key={u.title}
              className={`p-5 rounded-xl border ${
                isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-elastic-dev-blue/10'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-3"
                style={{ backgroundColor: `${u.color}22` }}
              >
                <FontAwesomeIcon icon={u.icon} style={{ color: u.color }} />
              </div>
              <h3 className={`font-bold text-lg leading-snug ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{u.title}</h3>
              <p className={`text-sm mt-2 ${isDark ? 'text-white/60' : 'text-elastic-ink'}`}>{u.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default UseCasesScene
