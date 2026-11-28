import { fireEvent, render, screen, within } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import History from './History'
import { MOODS, REASONS } from './model'
import type { Entry } from './model'

it('shows one month of cells and selects only that day’s moments', () => {
  const entries: Entry[] = Array.from({ length: 8 }, (_, index) => ({ id: String(index), timestamp: `2026-11-0${index + 1}T12:00:00.000Z`, mood: index % 2 ? 'good' : 'low', note: `Moment ${index}`, reasons: [] }))
  render(<History entries={entries} onDelete={() => true} onCheckIn={() => {}} />)
  expect(screen.getAllByRole('article')).toHaveLength(1)
  expect(screen.getByText('Moment 7')).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: /November 1, 2026: 1 moment/ }))
  expect(screen.getByText('Moment 0')).toBeVisible()
  expect(screen.queryByText('Moment 7')).not.toBeInTheDocument()
  fireEvent.change(screen.getByLabelText('Filter history by mood'), { target: { value: 'good' } })
  expect(screen.queryByRole('article')).not.toBeInTheDocument()
  expect(screen.getByText('4 moments this month')).toBeVisible()
  expect(screen.getByRole('button', { name: /November 1, 2026: 0 moments/ })).toHaveAttribute('aria-pressed', 'true')
  fireEvent.click(screen.getByRole('button', { name: /November 8, 2026: 1 moment/ }))
  expect(screen.getByText('Moment 7')).toBeVisible()
})

it('handles leap days, year boundaries, empty months and direct month jumps', () => {
  render(<History entries={[{ id: 'leap', timestamp: '2024-02-29T12:00:00.000Z', mood: 'great', note: 'Leap moment', reasons: [] }]} onDelete={() => true} onCheckIn={() => {}} />)
  expect(screen.getByRole('button', { name: /February 29, 2024: 1 moment/ })).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: 'Next month' }))
  expect(screen.getByRole('heading', { name: 'March 2024' })).toBeVisible()
  expect(screen.getByText('0 moments this month')).toBeVisible()
  fireEvent.change(screen.getByLabelText('Jump to month'), { target: { value: '2026-01' } })
  fireEvent.click(screen.getByRole('button', { name: 'Previous month' }))
  expect(screen.getByRole('heading', { name: 'December 2025' })).toBeVisible()
  fireEvent.change(screen.getByLabelText('Jump to month'), { target: { value: '2024-02' } })
  expect(screen.getByText('Leap moment')).toBeVisible()
})

it('shows all moments from a busy day and opens patterns only when requested', () => {
  const entries: Entry[] = Array.from({ length: 10 }, (_, index) => ({ id: String(index), timestamp: `2026-11-11T12:${String(index).padStart(2, '0')}:00.000Z`, mood: 'good', note: `Moment ${index}`, reasons: [] }))
  render(<History entries={entries} onDelete={() => true} onCheckIn={() => {}} />)
  expect(screen.getAllByRole('article')).toHaveLength(10)
  expect(screen.queryByRole('region', { name: 'Mood insights' })).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Your patterns' }))
  expect(screen.getByRole('dialog', { name: 'Your patterns' })).toBeVisible()
})

it('supports keyboard movement across month boundaries and a phone day sheet callback', () => {
  const onOpenDay = vi.fn()
  vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true })))
  render(<History entries={[{ id: 'last', timestamp: '2026-12-31T12:00:00.000Z', mood: 'good', note: '', reasons: [] }]} onDelete={() => true} onCheckIn={() => {}} onOpenDay={onOpenDay} />)
  fireEvent.keyDown(screen.getByRole('button', { name: /December 31, 2026: 1 moment/ }), { key: 'ArrowRight' })
  expect(screen.getByRole('heading', { name: 'January 2027' })).toBeVisible()
  const date = screen.getByRole('button', { name: /January 1, 2027: 0 moments/ })
  expect(date).toHaveAttribute('tabindex', '0')
  fireEvent.click(date)
  expect(onOpenDay).toHaveBeenCalledWith('2027-01-01', 'all')
  vi.unstubAllGlobals()
})

it('opens the full text of a long note in a panel', () => {
  const note = 'A long personal note. '.repeat(20)
  render(<History entries={[{ id: 'one', timestamp: '2026-11-11T12:00:00.000Z', mood: 'good', reasons: [], note }]} onDelete={() => true} onCheckIn={() => {}} />)
  fireEvent.click(screen.getByRole('button', { name: 'Read note' }))
  expect(screen.getByRole('dialog', { name: 'Your moment' })).toHaveTextContent(note.trim())
})

it('downloads the complete saved history on desktop', async () => {
  let file: Blob | undefined
  const objectUrl = vi.spyOn(URL, 'createObjectURL').mockImplementation(blob => { file = blob as Blob; return 'blob:history' })
  const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
  render(<History entries={[{ id: 'saved', timestamp: '2026-11-11T12:00:00.000Z', mood: 'good', reasons: ['Friends'], note: 'A private moment' }]} onDelete={() => true} onCheckIn={() => {}} />)
  fireEvent.click(screen.getByRole('button', { name: 'Download history' }))
  expect(click).toHaveBeenCalledOnce()
  expect(JSON.parse(await file!.text()).entries).toEqual([{ id: 'saved', timestamp: '2026-11-11T12:00:00.000Z', mood: 'good', reasons: ['Friends'], note: 'A private moment' }])
  objectUrl.mockRestore(); click.mockRestore()
})


it('keeps every saved mood, reason, note and timestamp reachable across months and local midnight', () => {
  const dates = [new Date(2026, 9, 31, 23, 59), new Date(2026, 10, 1, 0, 1), new Date(2026, 11, 1, 0, 1)]
  const entries: Entry[] = dates.flatMap((date, day) => MOODS.map((mood, index) => ({
    id: `${day}-${index}`, timestamp: new Date(date.getTime() + index * 1000).toISOString(), mood: mood.id,
    reasons: REASONS.slice(index % 3, index % 3 + 3), note: `Saved words ${day}-${index}: Garden, music & café.`,
  })))
  const original = JSON.stringify(entries)
  render(<History entries={entries} onDelete={() => true} onCheckIn={() => {}} />)
  expect(screen.getByText('15 moments kept in your journal. Select a day to explore.')).toBeVisible()
  for (let day = 0; day < dates.length; day++) {
    const date = dates[day]
    const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    fireEvent.change(screen.getByLabelText('Jump to month'), { target: { value: month } })
    const label = date.toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' })
    fireEvent.click(screen.getByRole('button', { name: `${label}: 5 moments. Low, Down, Okay, Good, Great` }))
    const articles = screen.getAllByRole('article')
    expect(articles).toHaveLength(5)
    for (const entry of entries.filter(item => item.id.startsWith(`${day}-`))) {
      const article = screen.getByText(entry.note).closest('article')!
      expect(article).toHaveAttribute('aria-label', `${MOODS.find(mood => mood.id === entry.mood)!.label} check-in`)
      expect(within(article).getByText(entry.reasons.join(' · '))).toBeVisible()
      expect(article.querySelector('time')).toHaveAttribute('datetime', entry.timestamp)
      fireEvent.click(within(article).getByRole('button', { name: 'Read note' }))
      const detail = screen.getByRole('dialog', { name: 'Your moment' })
      expect(detail).toHaveTextContent(entry.note)
      expect(detail).toHaveTextContent(entry.reasons.join(' · '))
      fireEvent.click(within(detail).getByRole('button', { name: 'Close your moment' }))
    }
  }
  expect(JSON.stringify(entries)).toBe(original)
})


it('swipes months from date cells without opening a day or bubbling to page navigation', () => {
  const onOpenDay = vi.fn(), pageSwipe = vi.fn()
  vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true })))
  try {
    render(<div onPointerDown={pageSwipe} onPointerUp={pageSwipe}><History entries={[{ id: 'last', timestamp: '2026-12-31T12:00:00.000Z', mood: 'good', note: '', reasons: [] }]} onDelete={() => true} onCheckIn={() => {}} onOpenDay={onOpenDay} /></div>)
    const cell = screen.getByRole('button', { name: /December 31, 2026: 1 moment/ })
    fireEvent.pointerDown(cell, { pointerType: 'touch', isPrimary: true, clientX: 280, clientY: 150 })
    fireEvent.pointerUp(cell, { pointerType: 'touch', isPrimary: true, clientX: 100, clientY: 155 })
    expect(screen.getByRole('heading', { name: 'January 2027' })).toBeVisible()
    const january = screen.getByRole('button', { name: /January 1, 2027: 0 moments/ })
    fireEvent.click(january, { detail: 1 })
    expect(onOpenDay).not.toHaveBeenCalled()
    fireEvent.pointerDown(january, { pointerType: 'touch', isPrimary: true, clientX: 100, clientY: 150 })
    fireEvent.pointerUp(january, { pointerType: 'touch', isPrimary: true, clientX: 280, clientY: 152 })
    expect(screen.getByRole('heading', { name: 'December 2026' })).toBeVisible()
    expect(pageSwipe).not.toHaveBeenCalled()
    const december = screen.getByRole('button', { name: /December 31, 2026: 1 moment/ })
    fireEvent.click(december, { detail: 0 })
    expect(onOpenDay).toHaveBeenCalledWith('2026-12-31', 'all')
    onOpenDay.mockClear()
    fireEvent.pointerDown(december, { pointerType: 'touch', isPrimary: true, clientX: 100, clientY: 150 })
    fireEvent.pointerUp(december, { pointerType: 'touch', isPrimary: true, clientX: 103, clientY: 151 })
    fireEvent.click(december)
    expect(onOpenDay).toHaveBeenCalledWith('2026-12-31', 'all')
  } finally { vi.unstubAllGlobals() }
})

it('ignores vertical, short, cancelled, secondary-touch and mouse drags in the calendar', () => {
  render(<History entries={[{ id: 'saved', timestamp: '2026-11-11T12:00:00.000Z', mood: 'good', note: '', reasons: [] }]} onDelete={() => true} onCheckIn={() => {}} />)
  const table = screen.getByRole('table')
  const start = { pointerType: 'touch', isPrimary: true, clientX: 280, clientY: 100 }
  fireEvent.pointerDown(table, start); fireEvent.pointerUp(table, { ...start, clientX: 100, clientY: 300 })
  fireEvent.pointerDown(table, start); fireEvent.pointerUp(table, { ...start, clientX: 250 })
  fireEvent.pointerDown(table, start); fireEvent.pointerCancel(table); fireEvent.pointerUp(table, { ...start, clientX: 100 })
  fireEvent.pointerDown(table, { ...start, isPrimary: false }); fireEvent.pointerUp(table, { ...start, isPrimary: false, clientX: 100 })
  fireEvent.pointerDown(table, { ...start, pointerType: 'mouse' }); fireEvent.pointerUp(table, { ...start, pointerType: 'mouse', clientX: 100 })
  expect(screen.getByRole('heading', { name: 'November 2026' })).toBeVisible()
})
