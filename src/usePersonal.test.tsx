import { act, renderHook, waitFor } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'
import usePersonal from './usePersonal'
it('keeps personal settings local when the migration is missing', async () => {
  localStorage.clear()
  const rpc = vi.fn().mockResolvedValue({ error: { code: 'PGRST202' } })
  const client = { rpc } as unknown as SupabaseClient
  const { result, unmount } = renderHook(() => usePersonal('journal-one', new Date(2026, 10, 28), true, client))
  await waitFor(() => expect(result.current.localOnly).toBe(true))
  act(() => result.current.addReason('Garden'))
  expect(result.current.reasons).toContain('Garden')
  expect(JSON.parse(localStorage.getItem('happi-personal:journal-one')!)).toEqual(expect.arrayContaining([expect.objectContaining({ key: 'reason:garden', active: true })]))
  expect(localStorage.getItem('happi-personal:journal-two')).toBeNull()
  unmount()
})
it('merges remote reasons and deletion records while uploading the local visit', async () => {
  localStorage.clear()
  const remote = [
    { key: 'reason:garden', value: 'Garden', active: true, updated_at: '2026-11-28T00:00:00+00:00' },
    { key: 'reason:work', value: 'Work', active: false, updated_at: '2026-11-28T00:00:00+00:00' },
  ]
  const range = vi.fn().mockResolvedValue({ data: remote, error: null })
  const eq = vi.fn().mockReturnValue({ order: () => ({ range }) })
  const client = { rpc: vi.fn().mockResolvedValue({ error: null }), from: vi.fn().mockReturnValue({ select: () => ({ eq }) }) } as unknown as SupabaseClient
  const { result, unmount } = renderHook(() => usePersonal('journal-one', new Date(2026, 10, 28), true, client))
  await waitFor(() => expect(result.current.reasons).toContain('Garden'))
  expect(result.current.reasons).not.toContain('Work')
  expect(client.rpc).toHaveBeenCalledWith('happi_save_personal', { p_items: expect.arrayContaining([expect.objectContaining({ key: 'visit:2026-11-28' })]) })
  expect(eq).toHaveBeenCalledWith('user_id', 'journal-one')
  unmount()
})
