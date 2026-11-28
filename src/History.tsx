import { useMemo, useRef, useState } from 'react'
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react'
import { localDay, MOODS } from './model'
import type { Entry } from './model'
import Panel from './Panel'
import useSectionSwipe from './useSectionSwipe'
import Insights from './Insights'
import { MoodFace } from './Icons'
import type { SaveResult } from './CheckIn'

export function EntryList({ entries, onDelete, compact = false }: { entries: Entry[]; onDelete: (entry: Entry) => SaveResult; compact?: boolean }) {
  const [reading, setReading] = useState<Entry | null>(null)
  const [confirmId, setConfirmId] = useState<string | null>(null)
  const deleteTriggers = useRef(new Map<string, HTMLButtonElement>())
  const [deleting, setDeleting] = useState(false)
  return <div className={`entry-list ${compact ? 'compact' : ''}`}>{[...entries].sort((a, b) => b.timestamp.localeCompare(a.timestamp)).map(entry => <article className="entry" key={entry.id} aria-label={`${MOODS.find(mood => mood.id === entry.mood)!.label} check-in`}>
    <MoodFace mood={entry.mood} />
    <div className="entry-content">
      <div className="entry-heading"><h3>{MOODS.find(mood => mood.id === entry.mood)!.label}</h3><time dateTime={entry.timestamp}>{new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time></div>
      {entry.reasons.length > 0 && <p className="entry-reasons">{entry.reasons.join(' · ')}</p>}
      {entry.note && <button type="button" className="entry-note-preview" aria-label="Read note" aria-haspopup="dialog" onClick={() => setReading(entry)}><span className="entry-note">{entry.note}</span><span className="entry-read">Read note <ArrowRight size={12} /></span></button>}
      {confirmId === entry.id && <div className="delete-confirm"><p>Delete this check-in?</p><button disabled={deleting} type="button" className="text-button" onClick={async () => { setDeleting(true); try { const result = onDelete(entry); if (typeof result === 'boolean' ? result : await result) setConfirmId(null) } finally { setDeleting(false) } }}>{deleting ? 'Deleting…' : 'Delete'}</button><button disabled={deleting} autoFocus type="button" className="text-button neutral" onClick={() => { setConfirmId(null); deleteTriggers.current.get(entry.id)?.focus() }}>Keep it</button></div>}
    </div>
    <button disabled={deleting} ref={element => { if (element) deleteTriggers.current.set(entry.id, element); else deleteTriggers.current.delete(entry.id) }} type="button" className="icon-button delete-button" aria-label="Delete check-in" aria-expanded={confirmId === entry.id} onClick={() => setConfirmId(entry.id)}><Trash2 size={16} /></button>
  </article>)}{reading && <Panel title="Your moment" onClose={() => setReading(null)}><p className="moment-detail-meta">{new Date(reading.timestamp).toLocaleString()} · {MOODS.find(mood => mood.id === reading.mood)!.label}</p>{reading.reasons.length > 0 && <p>{reading.reasons.join(' · ')}</p>}<p className="entry-note-full">{reading.note}</p></Panel>}</div>
}

export default function History({ entries, onDelete, onCheckIn, onOpenDay, daySheetOpen = false }: { entries: Entry[]; onDelete: (entry: Entry) => SaveResult; onCheckIn: () => void; onOpenDay?: (day: string, mood: string) => void; daySheetOpen?: boolean }) {
  const [filter, setFilter] = useState('all')
  const [patterns, setPatterns] = useState(false)
  const [selected, setSelected] = useState(() => localDay(new Date([...entries].sort((a, b) => b.timestamp.localeCompare(a.timestamp))[0]?.timestamp ?? Date.now())))
  const [month, setMonth] = useState(() => selected.slice(0, 7))
  const buttons = useRef(new Map<string, HTMLButtonElement>())
  const grouped = useMemo(() => {
    const days = new Map<string, Entry[]>()
    for (const entry of entries) {
      if (filter !== 'all' && entry.mood !== filter) continue
      const day = localDay(new Date(entry.timestamp))
      const moments = days.get(day)
      if (moments) moments.push(entry)
      else days.set(day, [entry])
    }
    return days
  }, [entries, filter])
  const start = new Date(`${month}-01T12:00:00`)
  const offset = (start.getDay() + 6) % 7
  const length = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate()
  const weeks = Math.ceil((offset + length) / 7)
  const selectedEntries = grouped.get(selected) ?? []
  const monthCount = [...grouped].filter(([day]) => day.startsWith(month)).reduce((sum, [, moments]) => sum + moments.length, 0)
  const monthLabel = start.toLocaleDateString([], { month: 'long', year: 'numeric' })
  const dayLabel = (day: string) => new Date(`${day}T12:00:00`).toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' })
  function changeMonth(value: string) {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) return
    setMonth(value)
    setSelected([...grouped.keys()].filter(day => day.startsWith(value)).sort().reverse()[0] ?? `${value}-01`)
  }
  function shiftMonth(direction: number) {
    const date = new Date(start.getFullYear(), start.getMonth() + direction, 1, 12)
    changeMonth(localDay(date).slice(0, 7))
  }
  const monthSwipe = useSectionSwipe(shiftMonth, { allowButtons: true })
  function exportHistory() {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), entries }, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `happi-day-history-${localDay(new Date())}.json`
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000)
  }
  return <div className="history-page calendar-history">
    <div className="page-intro"><h1>Your days, in colour.</h1><p>A month of moments. A little more perspective.</p></div>
    <div className="calendar-actions"><button className="text-button" type="button" aria-haspopup="dialog" onClick={() => setPatterns(true)}>Your patterns <ArrowRight size={14} /></button>{entries.length > 0 && <button className="text-button desktop-export" type="button" onClick={exportHistory}>Download history</button>}<label className="calendar-filter">Show <select value={filter} onChange={event => setFilter(event.target.value)} aria-label="Filter history by mood"><option value="all">All moods</option>{MOODS.map(mood => <option key={mood.id} value={mood.id}>{mood.label}</option>)}</select></label></div>
    <div className="calendar-layout">
      <section className="calendar-paper" aria-label="Mood calendar">
        <div className="calendar-heading"><div><h2 aria-live="polite">{monthLabel}</h2><span>{monthCount} {monthCount === 1 ? 'moment' : 'moments'} this month</span></div><div className="calendar-controls"><button type="button" className="icon-button" aria-label="Previous month" onClick={() => shiftMonth(-1)}><ChevronLeft size={18} /></button><button type="button" className="text-button" aria-label="Go to current month" onClick={() => { const today = localDay(new Date()); setMonth(today.slice(0, 7)); setSelected(today) }}>Today</button><button type="button" className="icon-button" aria-label="Next month" onClick={() => shiftMonth(1)}><ChevronRight size={18} /></button></div></div>
        <table className="mood-calendar" onPointerDown={event => { event.stopPropagation(); monthSwipe.onPointerDown(event) }} onPointerUp={event => { event.stopPropagation(); monthSwipe.onPointerUp(event) }} onPointerCancel={event => { event.stopPropagation(); monthSwipe.onPointerCancel() }} onClickCapture={monthSwipe.onClickCapture}><caption className="sr-only">{monthLabel} mood calendar. Select a date to read its moments.</caption><thead><tr>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => <th key={day} scope="col">{day}</th>)}</tr></thead><tbody>{Array.from({ length: weeks }, (_, week) => <tr key={week}>{Array.from({ length: 7 }, (_, column) => {
          const dayNumber = week * 7 + column - offset + 1
          if (dayNumber < 1 || dayNumber > length) return <td key={column} className="calendar-blank" />
          const day = `${month}-${String(dayNumber).padStart(2, '0')}`
          const moments = grouped.get(day) ?? []
          const moods = MOODS.filter(mood => moments.some(entry => entry.mood === mood.id))
          return <td key={column}><button type="button" className={`calendar-day ${moments.length ? 'has-moments' : ''}`} ref={element => { if (element) buttons.current.set(day, element); else buttons.current.delete(day) }} tabIndex={selected === day ? 0 : -1} aria-pressed={selected === day} aria-current={day === localDay(new Date()) ? 'date' : undefined} aria-label={`${dayLabel(day)}: ${moments.length} ${moments.length === 1 ? 'moment' : 'moments'}${moods.length ? `. ${moods.map(mood => mood.label).join(', ')}` : ''}`} onClick={() => { setSelected(day); if (onOpenDay && window.matchMedia?.('(max-width: 760px)').matches) onOpenDay(day, filter) }} onKeyDown={event => {
            const movement: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }
            if (!(event.key in movement)) return
            event.preventDefault(); event.stopPropagation()
            const date = new Date(`${day}T12:00:00`); date.setDate(date.getDate() + movement[event.key])
            const next = localDay(date); setMonth(next.slice(0, 7)); setSelected(next)
            requestAnimationFrame(() => buttons.current.get(next)?.focus())
          }}><span className="calendar-number">{dayNumber}</span><span className="calendar-moods" aria-hidden="true">{moods.map(mood => <i key={mood.id} style={{ background: mood.color }} />)}</span>{moments.length > 0 && <span className="calendar-count">{moments.length}<span> {moments.length === 1 ? 'moment' : 'moments'}</span></span>}</button></td>
        })}</tr>)}</tbody></table>
        <div className="calendar-footer"><div className="calendar-legend" aria-label="Mood colours">{MOODS.map(mood => <span key={mood.id}><i style={{ background: mood.color }} />{mood.label}</span>)}</div><label className="calendar-jump"><span className="sr-only">Jump to month</span><input type="month" aria-label="Jump to month" value={month} onChange={event => changeMonth(event.target.value)} /></label></div>
      </section>
      <section className={`calendar-detail ${onOpenDay ? 'uses-day-sheet' : ''}`} aria-label="Selected day" hidden={daySheetOpen}><div className="calendar-day-heading"><BookOpen size={18} /><h2>{dayLabel(selected)}</h2><span>{selectedEntries.length}</span></div>{selectedEntries.length ? <EntryList key={`${selected}:${filter}`} entries={selectedEntries} onDelete={onDelete} compact /> : <div className="calendar-day-empty"><p>{entries.length ? 'A little space between moments.' : 'Your story starts with a check-in.'}</p><span>{filter === 'all' ? 'No moments saved on this day.' : 'No moments with this mood on this day.'}</span><button type="button" className="text-button" onClick={onCheckIn}>Make a check-in <ArrowRight size={16} /></button></div>}</section>
    </div>
    <p className="calendar-total">{entries.length} {entries.length === 1 ? 'moment' : 'moments'} kept in your journal. Select a day to explore.</p>
    {patterns && <Panel title="Your patterns" onClose={() => setPatterns(false)}><Insights entries={entries} /></Panel>}
  </div>
}
