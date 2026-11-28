import { expect, it } from 'vitest'
import { currentStreak, reasonKey, validPersonal } from './personal'
import type { PersonalItem } from './personal'
const visits = (days: string[]): PersonalItem[] => days.map(value => ({ key: `visit:${value}`, value, active: true, updated_at: '2026-11-28T00:00:00.000Z' }))
it('counts consecutive calendar days, deduplicates visits and restarts after a gap', () => {
  expect(currentStreak(visits(['2026-11-27', '2026-11-28', '2026-11-28']), new Date(2026, 10, 28, 23, 59))).toBe(2)
  expect(currentStreak(visits(['2026-11-27', '2026-11-29']), new Date(2026, 10, 29))).toBe(1)
  expect(currentStreak(visits(['2026-12-31', '2027-01-01']), new Date(2027, 0, 1))).toBe(2)
  expect(currentStreak(visits(['2026-03-28', '2026-03-29', '2026-03-30']), new Date(2026, 2, 30))).toBe(3)
})
it('normalizes reason identity and rejects malformed stored rows', () => {
  expect(reasonKey('  My Garden ')).toBe(reasonKey('my garden'))
  expect(validPersonal({ key: 'reason:hi', value: 'Hi', active: false, updated_at: '2026-11-28T00:00:00Z' })).toBe(true)
  expect(validPersonal({ key: 'token', value: 'Hi', active: true, updated_at: 'invalid' })).toBe(false)
})
