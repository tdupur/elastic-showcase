import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck, faMinus } from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, Card, StandardNote, Dagger, tierColors } from '../components/ui'
import { TIER_NAMES, supportRow, findRow } from '../data/stats'
import { FOOTNOTES } from '../data/matrix'

const GRID = 'grid grid-cols-[210px_repeat(4,minmax(0,1fr))] gap-3'

function SupportScene() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const colors = tierColors(isDark)

  const get = (label) => supportRow(label)[1]
  const sla = findRow('99.95 % Monthly Uptime SLA')[3]

  const rows = [
    { label: 'Support level', kind: 'big', vals: get('Support level') },
    { label: 'Support coverage', kind: 'text', vals: get('Support coverage') },
    { label: 'Target initial response', kind: 'lines', vals: get('Target initial response time') },
    { label: 'Support contacts', kind: 'text', vals: get('Support contacts'), fn: '7' },
    { label: 'Unlimited incidents', kind: 'check', vals: get('Unlimited # of incidents') },
    { label: 'Ticket-based support', kind: 'check', vals: get('Ticket-based support') },
    { label: 'SLA-based support', kind: 'check', vals: get('SLA-based support') },
    { label: '99.95% monthly uptime SLA', kind: 'check', vals: sla },
  ]

  const render = (row, v, t) => {
    if (row.kind === 'check') {
      return v === 1
        ? <FontAwesomeIcon icon={faCheck} style={{ color: colors[t], opacity: t === 0 ? 0.7 : 1 }} />
        : <FontAwesomeIcon icon={faMinus} className="opacity-25" />
    }
    if (v === 0) return <FontAwesomeIcon icon={faMinus} className="opacity-25" />
    if (row.kind === 'big') return <span className="text-lg font-extrabold" style={{ color: colors[t] }}>{v}</span>
    if (row.kind === 'lines') {
      return (
        <span className="block text-[11px] leading-snug">
          {String(v).split(/\s(?=(?:Urgent|High|Normal):)/).map(l => <span key={l} className="block">{l}</span>)}
        </span>
      )
    }
    return <span className="text-sm">{v}</span>
  }

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="Support"
          before="Help When You"
          gradient="Need It"
          sub="Support coverage, response targets, and uptime commitments by tier."
        />

        <Card isDark={isDark} className="overflow-hidden">
          <div className={`${GRID} px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-center ${isDark ? 'bg-white/[0.04]' : 'bg-elastic-dev-blue/[0.04]'}`}>
            <span />
            {TIER_NAMES.map((n, t) => <span key={n} style={{ color: colors[t] }}>{n}<Dagger show={t === 0} /></span>)}
          </div>
          {rows.map((row, i) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + i * 0.05 }}
              className={`${GRID} px-5 py-2.5 items-center border-t text-center ${isDark ? 'border-white/5 text-white/90' : 'border-elastic-dev-blue/5 text-elastic-dark-ink'}`}
            >
              <span className="text-sm font-semibold text-left">
                {row.label}
                {row.fn && <sup title={FOOTNOTES[row.fn]} className="ml-0.5 cursor-help opacity-60">{row.fn}</sup>}
              </span>
              {row.vals.map((v, t) => <span key={t}>{render(row, v, t)}</span>)}
            </motion.div>
          ))}
        </Card>

        <p className={`text-xs mt-3 text-center ${isDark ? 'text-white/40' : 'text-elastic-ink/60'}`}>
          {FOOTNOTES['7']}
        </p>
        <StandardNote isDark={isDark} className="mt-1" />
      </div>
    </div>
  )
}

export default SupportScene
