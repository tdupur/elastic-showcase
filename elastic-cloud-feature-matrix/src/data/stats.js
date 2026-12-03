import { AREAS, ROWS, SUPPORT } from './matrix'

// Tier order matches the columns on elastic.co/subscriptions/cloud.
export const TIER_NAMES = ['Standard', 'Gold', 'Platinum', 'Enterprise']
export const SUPPORT_LEVELS = ['Limited', 'Base', 'Enhanced', 'Premium']

export const TOTAL = ROWS.length

export const tierCounts = [0, 1, 2, 3].map(t => ROWS.filter(r => r[3][t] === 1).length)

// Per area: total lines and lines included per tier.
export const areaStats = AREAS.map((name, a) => {
  const rows = ROWS.filter(r => r[0] === a)
  return {
    index: a,
    name,
    total: rows.length,
    per: [0, 1, 2, 3].map(t => rows.filter(r => r[3][t] === 1).length),
  }
})

// Rows that become available at tier t (and were not at t-1).
export function addedAt(t) {
  return ROWS.filter(r => r[3][t] === 1 && r[3][t - 1] !== 1)
}

// First tier (0..3) that includes a row, or -1.
export function firstTier(row) {
  return row[3].findIndex(v => v === 1)
}

export function findRow(name, area) {
  return ROWS.find(r => r[2] === name && (area === undefined || r[0] === area))
}

export function supportRow(label) {
  return SUPPORT.find(s => s[0] === label)
}

// Tiny hand-off so a scene can open the Explorer pre-filtered to an area.
// Scenes remount on navigation, so the Explorer reads this once on mount.
export const explorerHandoff = { area: -1, start: 'all' }
