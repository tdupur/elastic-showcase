import { Fragment, useMemo, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck, faMinus, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, Card, StandardNote, Dagger, tierColors } from '../components/ui'
import { TIER_NAMES, TOTAL, firstTier, explorerHandoff } from '../data/stats'
import { AREAS, ROWS, FOOTNOTES } from '../data/matrix'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'every', label: 'In every tier' },
  { id: 'gold', label: 'Starts at Gold', tier: 1 },
  { id: 'platinum', label: 'Starts at Platinum', tier: 2 },
  { id: 'enterprise', label: 'Starts at Enterprise', tier: 3 },
]

const GRID = 'grid grid-cols-[1fr_repeat(4,84px)] gap-2'

function ExplorerScene() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const colors = tierColors(isDark)

  // Read (and clear) any hand-off from the Areas / Ladder scenes once on mount.
  const [initial] = useState(() => {
    const h = { area: explorerHandoff.area, start: explorerHandoff.start }
    explorerHandoff.area = -1
    explorerHandoff.start = 'all'
    return h
  })
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState(initial.start)
  const [area, setArea] = useState(initial.area)

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const f = FILTERS.find(x => x.id === filter)
    return ROWS.filter(r => {
      if (area >= 0 && r[0] !== area) return false
      if (filter === 'every' && !r[3].every(v => v === 1)) return false
      if (f?.tier !== undefined && firstTier(r) !== f.tier) return false
      if (needle && !(r[2].toLowerCase().includes(needle) || r[1].toLowerCase().includes(needle))) return false
      return true
    })
  }, [q, filter, area])

  const chipBase = 'px-3 py-1.5 rounded-full text-xs font-semibold transition-all'
  const chipStyle = (on, color) => ({
    backgroundColor: on ? color : isDark ? 'rgba(255,255,255,0.08)' : 'rgba(16,28,63,0.07)',
    color: on ? (isDark && color !== colors[3] ? '#101C3F' : '#fff') : isDark ? 'rgba(255,255,255,0.75)' : '#343741',
  })

  const cell = (v, t) => {
    if (v === 1) return <FontAwesomeIcon icon={faCheck} style={{ color: colors[t], opacity: t === 0 ? 0.7 : 1 }} />
    if (v === 0) return <FontAwesomeIcon icon={faMinus} className="opacity-25" />
    return <span className="text-xs font-semibold" style={{ color: colors[t] }}>{v}</span>
  }

  let lastKey = ''

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="Feature Explorer"
          before="Search Every"
          gradient="Feature Line"
          sub="All feature lines from elastic.co/subscriptions/cloud. Search by name, pick an area, or filter by where a feature starts."
        />

        <div className="flex flex-wrap items-center gap-2 mb-3">
          <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border flex-1 min-w-[240px] ${isDark ? 'bg-white/[0.05] border-white/15' : 'bg-white border-elastic-dev-blue/15'}`}>
            <FontAwesomeIcon icon={faMagnifyingGlass} className={isDark ? 'text-white/50' : 'text-elastic-ink/50'} />
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Search features, e.g. SAML, ELSER, snapshots, ransomware..."
              className={`bg-transparent outline-none text-sm w-full ${isDark ? 'text-white placeholder-white/40' : 'text-elastic-dark-ink placeholder-elastic-ink/40'}`}
            />
          </div>
          <select
            value={area}
            onChange={e => setArea(parseInt(e.target.value))}
            className={`px-3 py-2 rounded-lg border text-xs ${isDark ? 'bg-elastic-dev-blue border-white/15 text-white' : 'bg-white border-elastic-dev-blue/15 text-elastic-dark-ink'}`}
          >
            <option value={-1}>All areas</option>
            {AREAS.map((a, i) => <option key={a} value={i}>{a}</option>)}
          </select>
        </div>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {FILTERS.map(f => (
            <button key={f.id} className={chipBase} onClick={() => setFilter(f.id)}
              style={chipStyle(filter === f.id, f.tier ? colors[f.tier] : isDark ? '#48EFCF' : '#101C3F')}>
              {f.label}
            </button>
          ))}
        </div>

        <Card isDark={isDark} className="overflow-hidden">
          <div className={`${GRID} px-4 py-2 text-[11px] font-bold uppercase tracking-wider ${isDark ? 'bg-white/[0.04] text-white/60' : 'bg-elastic-dev-blue/[0.04] text-elastic-ink'}`}>
            <span>Feature <span className="font-normal normal-case tracking-normal opacity-70">({shown.length} of {TOTAL})</span></span>
            {TIER_NAMES.map((n, t) => (
              <span key={n} className="text-center" style={{ color: colors[t] }}>{n}<Dagger show={t === 0} /></span>
            ))}
          </div>
          <div className="max-h-[42vh] overflow-y-auto">
            {shown.length === 0 && (
              <div className={`p-6 text-center text-sm ${isDark ? 'text-white/50' : 'text-elastic-ink/60'}`}>No feature lines match.</div>
            )}
            {shown.map((r, i) => {
              const key = `${r[0]}|${r[1]}`
              const showHead = key !== lastKey
              lastKey = key
              return (
                <Fragment key={i}>
                  {showHead && (
                    <div className={`px-4 py-1 text-[10px] font-bold uppercase tracking-wider border-t ${isDark ? 'bg-white/[0.035] border-white/5 text-elastic-teal/80' : 'bg-elastic-blue/[0.05] border-elastic-dev-blue/5 text-elastic-blue'}`}>
                      {area >= 0 ? '' : `${AREAS[r[0]]}${r[1] ? ' · ' : ''}`}{r[1]}
                    </div>
                  )}
                  <div className={`${GRID} px-4 py-1.5 text-sm items-center border-t ${isDark ? 'border-white/5 text-white/90' : 'border-elastic-dev-blue/5 text-elastic-dark-ink'}`}>
                    <span className="leading-snug">
                      {r[2]}
                      {r[4].map(n => (
                        <sup key={n} title={FOOTNOTES[n] || `Footnote ${n} on elastic.co/subscriptions/cloud`} className="ml-0.5 cursor-help opacity-60">{n}</sup>
                      ))}
                    </span>
                    {r[3].map((v, t) => <span key={t} className="text-center">{cell(v, t)}</span>)}
                  </div>
                </Fragment>
              )
            })}
          </div>
        </Card>
        <p className={`text-xs mt-2 text-center ${isDark ? 'text-white/40' : 'text-elastic-ink/60'}`}>
          Hover a footnote number for details. The official page is the source of truth.
        </p>
        <StandardNote isDark={isDark} className="mt-1" />
      </div>
    </div>
  )
}

export default ExplorerScene
