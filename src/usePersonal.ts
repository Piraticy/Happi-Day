import { useCallback, useEffect, useRef, useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { localDay } from './model'
import { DEFAULT_REASONS, reasonKey, validPersonal } from './personal'
import type { PersonalItem } from './personal'

export default function usePersonal(identity: string, now: Date, active: boolean, client?: SupabaseClient) {
  const storageKey = `happi-personal:${identity}`
  const [error, setError] = useState('')
  const [localOnly, setLocalOnly] = useState(false)
  const [items, setItems] = useState<PersonalItem[]>(() => {
    try { const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]'); return Array.isArray(saved) ? saved.filter(validPersonal) : [] } catch { return [] }
  })
  const current = useRef(items)
  const pending = useRef(new Map(items.map(item => [item.key, item])))
  const commit = useCallback((next: PersonalItem[]) => {
    try { localStorage.setItem(storageKey, JSON.stringify(next)); setError('') }
    catch { setError('Your personal settings couldn’t save here. Allow browser storage and try again.') }
    current.current = next; setItems(next)
  }, [storageKey])
  const change = useCallback((key: string, value: string, enabled: boolean) => {
    const item = { key, value, active: enabled, updated_at: new Date().toISOString() }
    pending.current.set(key, item)
    commit([...current.current.filter(row => row.key !== key), item])
  }, [commit])
  const day = localDay(now)
  useEffect(() => {
    if (active && !document.hidden && !current.current.some(item => item.key === `visit:${day}`)) change(`visit:${day}`, day, true)
  }, [active, now, day, change])
  useEffect(() => {
    if (!client || !active) return
    let cancelled = false, running = false, unavailable = false
    const sync = async () => {
      if (running || unavailable || document.hidden || !navigator.onLine) return
      running = true
      try {
        const batch = [...pending.current.values()]
        if (batch.length) {
          // Only send newer local rows; the RPC preserves edits already made on another device.
          const result = await client.rpc('happi_save_personal', { p_items: batch })
          if (result.error) throw result.error
          if (cancelled) return
          batch.forEach(item => { if (pending.current.get(item.key) === item) pending.current.delete(item.key) })
        }
        const rows: PersonalItem[] = []
        for (let offset = 0; ; offset += 500) {
          const result = await client.from('happi_personal').select('key,value,active,updated_at').eq('user_id', identity).order('key').range(offset, offset + 499)
          if (result.error) throw result.error
          if (cancelled) return
          rows.push(...result.data.filter(validPersonal))
          if (result.data.length < 500) break
        }
        const merged = new Map(current.current.map(item => [item.key, item]))
        for (const item of rows) {
          if (!pending.current.has(item.key)) merged.set(item.key, { ...item, updated_at: new Date(item.updated_at).toISOString() })
        }
        const next = [...merged.values()]
        if (JSON.stringify(next) !== JSON.stringify(current.current)) commit(next)
        setLocalOnly(false)
      } catch (caught) {
        if (cancelled) return
        const code = (caught as { code?: string }).code
        unavailable = ['PGRST202', '42P01', 'PGRST205'].includes(code ?? '')
        setLocalOnly(true)
      } finally { running = false }
    }
    void sync()
    const timer = window.setInterval(sync, 15_000)
    window.addEventListener('focus', sync); window.addEventListener('online', sync)
    return () => { cancelled = true; clearInterval(timer); window.removeEventListener('focus', sync); window.removeEventListener('online', sync) }
  }, [client, identity, active, commit])
  const reasons = [...new Map([...DEFAULT_REASONS.map(value => ({ key: reasonKey(value), value, active: true })), ...items.filter(item => item.key.startsWith('reason:'))].map(item => [item.key, item])).values()].filter(item => item.active).map(item => item.value)
  return { items, reasons, error, localOnly, addReason: (value: string) => { const clean = value.trim(); if (clean && clean.length <= 500 && !reasons.some(reason => reasonKey(reason) === reasonKey(clean))) change(reasonKey(clean), clean, true) }, removeReason: (value: string) => change(reasonKey(value), value, false) }
}
