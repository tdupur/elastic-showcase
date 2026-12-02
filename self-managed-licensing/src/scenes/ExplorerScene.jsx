import { useMemo, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck, faMinus, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { useTheme } from '../context/ThemeContext'
import { SceneHeader, Card, tierColors } from '../components/ui'
import { AREAS, ROWS, FOOTNOTES } from '../data/features'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'basic', label: 'In Basic' },
  { id: 'ent', label: 'Enterprise only' },
]

function ExplorerScene() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const c = tierColors(isDark)
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')
  const [area, setArea] = useState(-1)

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return ROWS.filter(r => {
      if (area >= 0 && r[0] !== area) return false
      if (filter === 'basic' && !r[2]) return false
      if (filter === 'ent' && r[2]) return false
      if (needle && !r[1].toLowerCase().includes(needle)) return false
      return true
    })
  }, [q, filter, area])

  const chipBase = 'px-3 py-1.5 rounded-full text-xs font-semibold transition-all'
  const chipStyle = (on, color) => ({
    backgroundColor: on ? color : isDark ? 'rgba(255,255,255,0.08)' : 'rgba(16,28,63,0.07)',
    color: on ? (color === c.basic && isDark ? '#101C3F' : '#fff') : isDark ? 'rgba(255,255,255,0.75)' : '#343741',
  })

  return (
    <div className="scene">
      <div className="max-w-6xl mx-auto w-full">
        <SceneHeader
          isDark={isDark}
          eyebrow="Feature Explorer"
          before="Search Every"
          gradient="Feature Line"
          sub="All self-managed lines from elastic.co/subscriptions. Type a feature, filter by tier, or pick an area."
        />

        <div className="flex flex-wrap items-center gap-2 mb-3">
          <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border flex-1 min-w-[260px] ${isDark ? 'bg-white/[0.05] border-white/15' : 'bg-white border-elastic-dev-blue/15'}`}>
            <FontAwesomeIcon icon={faMagnifyingGlass} className={isDark ? 'text-white/50' : 'text-elastic-ink/50'} />
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Search features, e.g. SAML, audit, ELSER, ransomware..."
              className={`bg-transparent outline-none text-sm w-full ${isDark ? 'text-white placeholder-white/40' : 'text-elastic-dark-ink placeholder-elastic-ink/40'}`}
            />
          </div>
          {FILTERS.map(f => (
            <button key={f.id} className={chipBase} onClick={() => setFilter(f.id)}
              style={chipStyle(filter === f.id, f.id === 'ent' ? c.ent : f.id === 'basic' ? c.basic : isDark ? '#0B64DD' : '#101C3F')}>
              {f.label}
            </button>
          ))}
          <select
            value={area}
            onChange={e => setArea(parseInt(e.target.value))}
            className={`px-3 py-2 rounded-lg border text-xs ${isDark ? 'bg-elastic-dev-blue border-white/15 text-white' : 'bg-white border-elastic-dev-blue/15 text-elastic-dark-ink'}`}
          >
            <option value={-1}>All areas</option>
            {AREAS.map((a, i) => <option key={a} value={i}>{a}</option>)}
          </select>
        </div>

        <Card isDark={isDark} className="overflow-hidden">
          <div className={`grid grid-cols-[1fr_190px_90px_100px] gap-3 px-4 py-2 text-[11px] font-bold uppercase tracking-wider ${isDark ? 'bg-white/[0.04] text-white/60' : 'bg-elastic-dev-blue/[0.04] text-elastic-ink'}`}>
            <span>Feature <span className="font-normal normal-case tracking-normal opacity-70">({shown.length} of {ROWS.length})</span></span>
            <span>Area</span>
            <span className="text-center" style={{ color: c.basic }}>Basic</span>
            <span className="text-center" style={{ color: c.ent }}>Enterprise</span>
          </div>
          <div className="max-h-[46vh] overflow-y-auto">
            {shown.length === 0 && (
              <div className={`p-6 text-center text-sm ${isDark ? 'text-white/50' : 'text-elastic-ink/60'}`}>No feature lines match.</div>
            )}
            {shown.map((r, i) => (
              <div key={i} className={`grid grid-cols-[1fr_190px_90px_100px] gap-3 px-4 py-1.5 text-sm items-center border-t ${isDark ? 'border-white/5 text-white/90' : 'border-elastic-dev-blue/5 text-elastic-dark-ink'}`}>
                <span>
                  {r[1]}
                  {r[4].map(n => (
                    <sup key={n} title={FOOTNOTES[n] || `Footnote ${n} on elastic.co/subscriptions`} className="ml-0.5 cursor-help opacity-60">{n}</sup>
                  ))}
                </span>
                <span className={`text-xs truncate ${isDark ? 'text-white/50' : 'text-elastic-ink/70'}`}>{AREAS[r[0]]}</span>
                <span className="text-center">
                  {r[2] ? <FontAwesomeIcon icon={faCheck} style={{ color: c.basic }} /> : <FontAwesomeIcon icon={faMinus} className="opacity-30" />}
                </span>
                <span className="text-center text-xs">
                  {r[3] === 1 ? <FontAwesomeIcon icon={faCheck} style={{ color: c.ent }} />
                    : r[3] === 0 ? <span className="opacity-50" title="Elastic Cloud only">Cloud only</span>
                    : <span style={{ color: c.ent }} className="font-semibold">{r[3]}</span>}
                </span>
              </div>
            ))}
          </div>
        </Card>
        <p className={`text-xs mt-2 text-center ${isDark ? 'text-white/40' : 'text-elastic-ink/60'}`}>
          Hover a footnote number for details. The official page is the source of truth.
        </p>
      </div>
    </div>
  )
}

export default ExplorerScene
