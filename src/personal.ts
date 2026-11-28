import { localDay } from './model'

export const DEFAULT_REASONS = ['Me time', 'Work', 'Sleep', 'Friends', 'Family', 'Health', 'Weather', 'Money', 'Movement', 'Food', 'Study', 'Travel', 'Home', 'Relationships', 'Music', 'A small win']
export type PersonalItem = { key: string; value: string; active: boolean; updated_at: string }
export function reasonKey(value: string) { return `reason:${value.trim().toLowerCase()}` }
export function validPersonal(item: unknown): item is PersonalItem {
  if (!item || typeof item !== 'object') return false
  const row = item as PersonalItem
  return typeof row.key === 'string' && /^(reason:|visit:)/.test(row.key) && row.key.length <= 507 && typeof row.value === 'string' && row.value.length <= 500 && typeof row.active === 'boolean' && typeof row.updated_at === 'string' && Number.isFinite(Date.parse(row.updated_at))
}
export function currentStreak(items: PersonalItem[], now: Date) {
  const days = new Set(items.filter(item => item.active && item.key.startsWith('visit:')).map(item => item.value))
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  let count = 0
  while (days.has(localDay(date))) { count++; date.setDate(date.getDate() - 1) }
  return count
}
