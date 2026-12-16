import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faCloud, faTableColumns, faFileLines, faHourglassHalf, faComments, faMicrochip, faLock, faCircleExclamation
} from '@fortawesome/free-solid-svg-icons'

const limits = [
  {
    icon: faCloud,
    color: '#0B64DD',
    title: 'Serverless, Complete tier',
    description: 'Runs only in Elastic Observability Serverless projects on the Complete tier. Not on Elastic Cloud Hosted or self-managed.',
  },
  {
    icon: faTableColumns,
    color: '#48EFCF',
    title: 'Default space only',
    description: 'It works only in the default space for now. Investigations can still query data that connectors reach.',
  },
  {
    icon: faFileLines,
    color: '#FEC514',
    title: 'Detection is built for logs',
    description: 'Metrics and traces sources are accepted, but detection finds fewer problems in them. Investigations query all three.',
  },
  {
    icon: faHourglassHalf,
    color: '#FF957D',
    title: 'Detection needs time to learn',
    description: 'Expect first signals 40 minutes to about 2.5 hours after you turn it on. A quiet system can stay at zero events.',
  },
  {
    icon: faComments,
    color: '#F04E98',
    title: 'Slack only',
    description: 'Automations post results to Slack. Microsoft Teams, direct messages, and email are not supported.',
  },
  {
    icon: faMicrochip,
    color: '#0B64DD',
    title: 'No bring-your-own model',
    description: 'Elastic picks the models and runs them through EIS. There is no air-gapped option in Tech Preview.',
  },
  {
    icon: faLock,
    color: '#48EFCF',
    title: 'Public endpoints for external clusters',
    description: 'External Elasticsearch connectors reach a cluster over the public internet. mTLS and AWS PrivateLink are not supported.',
  },
  {
    icon: faCircleExclamation,
    color: '#FEC514',
    title: 'It can be wrong',
    description: 'A conclusion can sound sure and still be wrong. Check the hypothesis tree and evidence, and tell it where your data lives.',
  },
]

function TechPreviewScene({ onNext, scenes, allScenes, onNavigate, demoUrl }) {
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
          <span className={`text-eyebrow text-sm ${isDark ? 'text-elastic-yellow' : 'text-elastic-blue'}`}>
            Tech Preview
          </span>
          <h2 className={`text-headline text-4xl md:text-5xl font-extrabold mt-4 ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>
            What to <span className="gradient-text">know today</span>
          </h2>
          <p className={`text-paragraph text-base mt-3 max-w-3xl mx-auto ${isDark ? 'text-elastic-light-grey' : 'text-elastic-ink'}`}>
            Elastic nightshift is in Tech Preview. These are the main things that do not work yet, so you can plan a pilot with clear expectations.
          </p>
        </motion.div>

        <div className="grid grid-cols-4 gap-3">
          {limits.map((l, i) => (
            <motion.div
              key={l.title}
              className={`p-4 rounded-xl border ${
                isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-elastic-dev-blue/10'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                style={{ backgroundColor: `${l.color}22` }}
              >
                <FontAwesomeIcon icon={l.icon} style={{ color: l.color }} />
              </div>
              <h3 className={`font-bold text-sm leading-snug ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{l.title}</h3>
              <p className={`text-xs mt-1.5 ${isDark ? 'text-white/60' : 'text-elastic-ink'}`}>{l.description}</p>
            </motion.div>
          ))}
        </div>

        <p className={`text-xs text-center mt-4 ${isDark ? 'text-white/40' : 'text-elastic-ink/60'}`}>
          See the Limitations page in the docs for the full list and workarounds. Share feedback from the Elastic nightshift home page menu.
        </p>
      </div>
    </div>
  )
}

export default TechPreviewScene
