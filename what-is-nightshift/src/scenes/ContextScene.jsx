import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faGraduationCap, faUserPen, faFingerprint, faServer, faBoxArchive
} from '@fortawesome/free-solid-svg-icons'

// Top layer first, matching the doc's bottom-to-top stack
const layers = [
  {
    id: 'learnings',
    icon: faGraduationCap,
    color: '#0B64DD',
    title: 'Learnings: Wiki and Memory',
    writer: 'Elastic nightshift, after each investigation',
    used: 'The Wiki is read at the start of every investigation. Memory is searched by meaning and recalled when an investigation looks similar.',
    example: 'After a slow-service investigation it can save where that service’s telemetry lives, so the next one does not search for the right indices again.',
  },
  {
    id: 'yours',
    icon: faUserPen,
    color: '#F04E98',
    title: 'Your knowledge: custom context',
    writer: 'You',
    used: 'Added to every investigation and chat in the space, and to a single automation through its instructions.',
    example: 'Who owns a service, which checks your team always runs first, how you name things, or where your runbooks and code live.',
  },
  {
    id: 'kis',
    icon: faFingerprint,
    color: '#48EFCF',
    title: 'Knowledge Indicators',
    writer: 'Elastic nightshift, from your detection sources',
    used: 'Used when detection creates rules and finds significant events. Investigations get KIs only through significant events.',
    example: 'Facts and queries extracted from your data: services, dependencies, and known failure patterns.',
  },
  {
    id: 'telemetry',
    icon: faServer,
    color: '#FF957D',
    title: 'Your telemetry',
    writer: 'Your systems',
    used: 'The raw logs, metrics, and traces that every investigation reads and detection watches.',
    example: 'The foundation that everything else is built from.',
  },
]

function ContextScene({ onNext, scenes, allScenes, onNavigate, demoUrl }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [active, setActive] = useState(0)
  const layer = layers[active]

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className={`text-eyebrow text-sm ${isDark ? 'text-elastic-teal' : 'text-elastic-blue'}`}>
            Context
          </span>
          <h2 className={`text-headline text-4xl md:text-5xl font-extrabold mt-4 ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>
            It gets <span className="gradient-text">further ahead</span> every time
          </h2>
          <p className={`text-paragraph text-base mt-3 max-w-3xl mx-auto ${isDark ? 'text-elastic-light-grey' : 'text-elastic-ink'}`}>
            A model brings general troubleshooting skills, not knowledge of your services. Context fills that gap, so investigations spend their time on the problem.
          </p>
        </motion.div>

        <div className="grid grid-cols-5 gap-5">
          {/* Layer stack */}
          <div className="col-span-2 space-y-3">
            {layers.map((l, i) => {
              const isActive = i === active
              return (
                <motion.button
                  key={l.id}
                  onClick={() => setActive(i)}
                  className={`w-full p-4 rounded-xl border text-left flex items-center gap-4 transition-all ${
                    isActive
                      ? 'border-2'
                      : isDark ? 'bg-white/[0.04] border-white/10 hover:border-white/25' : 'bg-white border-elastic-dev-blue/10 hover:border-elastic-dev-blue/30'
                  }`}
                  style={isActive ? { borderColor: l.color, backgroundColor: `${l.color}18` } : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${l.color}26` }}
                  >
                    <FontAwesomeIcon icon={l.icon} style={{ color: l.color }} />
                  </div>
                  <span className={`font-bold ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{l.title}</span>
                </motion.button>
              )
            })}
          </div>

          {/* Detail */}
          <div className="col-span-3 flex flex-col gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={layer.id}
                className={`p-6 rounded-xl border flex-1 ${
                  isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-elastic-dev-blue/10'
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <h3 className={`font-bold text-xl mb-4 ${isDark ? '' : 'text-elastic-dark-ink'}`} style={isDark ? { color: layer.color } : undefined}>{layer.title}</h3>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className={`text-eyebrow text-xs ${isDark ? 'text-white/40' : 'text-elastic-dev-blue/50'}`}>Who writes it</dt>
                    <dd className={isDark ? 'text-white/80' : 'text-elastic-ink'}>{layer.writer}</dd>
                  </div>
                  <div>
                    <dt className={`text-eyebrow text-xs ${isDark ? 'text-white/40' : 'text-elastic-dev-blue/50'}`}>When it is used</dt>
                    <dd className={isDark ? 'text-white/80' : 'text-elastic-ink'}>{layer.used}</dd>
                  </div>
                  <div>
                    <dt className={`text-eyebrow text-xs ${isDark ? 'text-white/40' : 'text-elastic-dev-blue/50'}`}>For example</dt>
                    <dd className={isDark ? 'text-white/80' : 'text-elastic-ink'}>{layer.example}</dd>
                  </div>
                </dl>
              </motion.div>
            </AnimatePresence>

            <div className={`px-5 py-3 rounded-xl border flex items-start gap-3 text-sm ${
              isDark ? 'bg-white/[0.04] border-white/10 text-white/70' : 'bg-white border-elastic-dev-blue/10 text-elastic-ink'
            }`}>
              <FontAwesomeIcon icon={faBoxArchive} className={`mt-1 ${isDark ? 'text-elastic-teal' : 'text-elastic-blue'}`} />
              <span>
                <span className={`font-bold ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>Review and correct it.</span>{' '}
                The Knowledge page shows everything it has learned. If a Wiki page or memory is wrong or outdated, archive it, then add what is right as custom context.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContextScene
