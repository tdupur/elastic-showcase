import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBolt, faMagnifyingGlass, faBookOpen, faLightbulb, faUserCheck,
  faPlay, faPause, faChevronRight
} from '@fortawesome/free-solid-svg-icons'

const steps = [
  {
    id: 'trigger',
    icon: faBolt,
    color: '#FF957D',
    label: 'An investigation starts',
    sublabel: 'Question · Alert · Automation',
    detail: 'It can start from a question you ask, from selecting Investigate on an alert or significant event, or from an automation.',
    bullets: ['Ask about your system in plain language', 'Select Investigate on an alert or significant event', 'Let an automation start it for you'],
  },
  {
    id: 'investigate',
    icon: faMagnifyingGlass,
    color: '#F04E98',
    label: 'It investigates',
    sublabel: 'Queries · Code · Hypotheses',
    detail: 'Elastic nightshift queries your data, reads connected code, and tests hypotheses. Each explanation is ranked by confidence.',
    bullets: ['Queries your logs, metrics, and traces', 'Reads connected code and pull requests', 'Tests hypotheses and ranks them by confidence'],
  },
  {
    id: 'context',
    icon: faBookOpen,
    color: '#48EFCF',
    label: 'It uses and builds context',
    sublabel: 'Wiki · Memory',
    detail: 'It reads its Wiki and Memory first to get context about your system, then saves what it learns for next time.',
    bullets: ['Starts from what it already knows', 'Recalls lessons from similar past investigations', 'Saves new learnings after it finishes'],
  },
  {
    id: 'propose',
    icon: faLightbulb,
    color: '#FEC514',
    label: 'It proposes actions',
    sublabel: 'Cause · Evidence · Next steps',
    detail: 'You get a likely cause, the evidence behind it, proposed actions, and what it was unsure of.',
    bullets: ['Likely cause and supporting evidence', 'Proposed actions to take', 'What it was unsure of'],
  },
  {
    id: 'decide',
    icon: faUserCheck,
    color: '#0B64DD',
    label: 'You decide',
    sublabel: 'Apply · Decline',
    detail: 'It does not change your environment unless you let it run your workflows. You apply or decline each action. Administrators set run limits and can pause detection.',
    bullets: ['Mark each action as applied, or decline it', 'Check the hypothesis tree before you act', 'Conclusions can be wrong, so review the reasoning'],
  },
]

function FlowArrow({ active, isDark }) {
  return (
    <div className="flex items-center justify-center w-8 flex-shrink-0">
      <FontAwesomeIcon
        icon={faChevronRight}
        className={`text-sm transition-colors duration-300 ${
          active
            ? isDark ? 'text-elastic-teal' : 'text-elastic-blue'
            : isDark ? 'text-white/20' : 'text-elastic-dev-blue/20'
        }`}
      />
    </div>
  )
}

function HowItWorksScene({ onNext, scenes, allScenes, onNavigate, demoUrl }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => {
      setActive(prev => {
        if (prev >= steps.length - 1) { setPlaying(false); return prev }
        return prev + 1
      })
    }, 2200)
    return () => clearInterval(t)
  }, [playing])

  const step = steps[active]

  const togglePlay = () => {
    if (!playing && active >= steps.length - 1) setActive(0)
    setPlaying(p => !p)
  }

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className={`text-eyebrow text-sm ${isDark ? 'text-elastic-teal' : 'text-elastic-blue'}`}>
            How It Works
          </span>
          <h2 className={`text-headline text-4xl md:text-5xl font-extrabold mt-4 ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>
            From trigger to <span className="gradient-text">your decision</span>
          </h2>
          <p className={`text-paragraph text-base mt-3 max-w-2xl mx-auto ${isDark ? 'text-elastic-light-grey' : 'text-elastic-ink'}`}>
            How an investigation flows from a trigger, through context, to the proposed actions you decide on.
          </p>
        </motion.div>

        {/* Flow */}
        <div className="flex items-stretch justify-center mb-5">
          {steps.map((s, i) => {
            const isActive = i === active
            const isDone = i < active
            return (
              <div key={s.id} className="flex items-stretch">
                <motion.button
                  onClick={() => { setPlaying(false); setActive(i) }}
                  className={`w-44 p-4 rounded-xl border text-center transition-all ${
                    isActive
                      ? 'border-2'
                      : isDark ? 'bg-white/[0.04] border-white/10 hover:border-white/25' : 'bg-white border-elastic-dev-blue/10 hover:border-elastic-dev-blue/30'
                  }`}
                  style={isActive ? { borderColor: s.color, backgroundColor: `${s.color}18` } : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-2"
                    style={{ backgroundColor: `${s.color}${isActive || isDone ? '33' : '1a'}` }}
                  >
                    <FontAwesomeIcon icon={s.icon} style={{ color: s.color }} />
                  </div>
                  <div className={`text-code text-xs mb-1 ${isDark ? 'text-white/40' : 'text-elastic-dev-blue/40'}`}>0{i + 1}</div>
                  <div className={`font-bold text-sm leading-tight ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{s.label}</div>
                  <div className={`text-xs mt-1 ${isDark ? 'text-white/50' : 'text-elastic-ink/70'}`}>{s.sublabel}</div>
                </motion.button>
                {i < steps.length - 1 && <FlowArrow active={i < active} isDark={isDark} />}
              </div>
            )
          })}
        </div>

        {/* Detail */}
        <div className="flex items-stretch gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.id}
              className={`flex-1 p-6 rounded-xl border ${
                isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-elastic-dev-blue/10'
              }`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className={`font-bold text-xl mb-2 ${isDark ? '' : 'text-elastic-dark-ink'}`} style={isDark ? { color: step.color } : undefined}>{step.label}</h3>
              <p className={`text-base mb-4 ${isDark ? 'text-white/75' : 'text-elastic-ink'}`}>{step.detail}</p>
              <ul className="space-y-2">
                {step.bullets.map(b => (
                  <li key={b} className={`flex items-start gap-2 text-sm ${isDark ? 'text-white/65' : 'text-elastic-ink'}`}>
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: step.color }} />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-col justify-center gap-3">
            <button
              onClick={togglePlay}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all ${
                isDark ? 'bg-elastic-teal/15 text-elastic-teal hover:bg-elastic-teal/25' : 'bg-elastic-blue/10 text-elastic-blue hover:bg-elastic-blue/20'
              }`}
            >
              <FontAwesomeIcon icon={playing ? faPause : faPlay} className="text-xs" />
              {playing ? 'Pause' : 'Play flow'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HowItWorksScene
