import { useRef, useState } from 'react'
import { ArrowRight, Check, ChevronDown, Plus, X } from 'lucide-react'
import { makeEntry, MOODS, REASONS } from './model'
import type { Entry, Mood } from './model'
import Panel from './Panel'
import { MoodFace } from './Icons'

export type SaveResult = boolean | Promise<boolean>
type Props = { onSave: (entry: Entry) => SaveResult; savedReasons?: string[]; onAddReason?: (reason: string) => void; onRemoveReason?: (reason: string) => void }
const REASON_PROMPTS = ['Weather', 'Money', 'Movement', 'Food', 'Study', 'Travel', 'Home', 'Relationships', 'Music', 'A small win']

export default function CheckIn({ onSave, savedReasons = [...REASONS, ...REASON_PROMPTS], onAddReason, onRemoveReason }: Props) {
  const [mood, setMood] = useState<Mood | null>(null)
  const [reasons, setReasons] = useState<string[]>([])
  const [note, setNote] = useState('')
  const [feelingsOpen, setFeelingsOpen] = useState(false)
  const [feelings, setFeelings] = useState<string[]>([])
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [editing, setEditing] = useState(false)
  const [newReason, setNewReason] = useState('')
  const pending = useRef(false)
  const retry = useRef<{ signature: string; entry: Entry } | null>(null)
  const feelingIdeas: Record<Mood, string[]> = { low: ['Overwhelmed', 'Grieving', 'Exhausted', 'Lonely', 'Anxious'], down: ['Sad', 'Frustrated', 'Worried', 'Tired', 'Disappointed'], okay: ['Calm', 'Uncertain', 'Numb', 'Content', 'Reflective'], good: ['Hopeful', 'Relaxed', 'Connected', 'Proud', 'Grateful'], great: ['Joyful', 'Energized', 'Excited', 'Loved', 'Inspired'] }
  const descriptions: Record<Mood, string> = {
    low: 'You don’t have to put a positive spin on it.',
    down: 'There’s room for the harder moments, too.',
    okay: 'Somewhere in the middle is a feeling, too.',
    good: 'A good moment is worth noticing.',
    great: 'Let’s make a little room for that good feeling.',
  }

  return <form className="checkin-form" aria-busy={saving} onSubmit={async event => {
    event.preventDefault()
    if (pending.current) return
    pending.current = true
    setSaving(true)
    try {
      const combined = [feelings.length ? `Feeling: ${feelings.join(', ')}` : '', note.trim()].filter(Boolean).join(' — ')
      if (combined.length > 500) throw new Error('Keep your feelings and reason together under 500 characters.')
      const signature = JSON.stringify([mood, reasons, combined])
      const entry = retry.current?.signature === signature ? retry.current.entry : makeEntry(mood ?? '', reasons, combined)
      retry.current = { signature, entry }
      const result = onSave(entry)
      if (typeof result === 'boolean' ? result : await result) { note.split(',').map(value => value.trim()).filter(Boolean).forEach(value => onAddReason?.(value)); setMood(null); setFeelings([]); setFeelingsOpen(false); setReasons([]); setNote(''); setDetailsOpen(false); setFormError(''); retry.current = null }
    } catch (error) { setFormError((error as Error).message) }
    finally { pending.current = false; setSaving(false) }
  }}>
    <p className="moment-time">Check in anytime. We’ll remember when.</p>
    <fieldset className="mood-fieldset">
      <legend className="sr-only">How are you feeling?</legend>
      <div className="mood-options">{MOODS.map(item => <label key={item.id} className={`mood-option ${mood === item.id ? 'is-selected' : ''}`}>
        <input type="radio" name="mood" disabled={saving} value={item.id} checked={mood === item.id} onChange={() => { setMood(item.id); setFeelings([]) }} />
        <MoodFace mood={item.id} />
        <span>{item.label}</span>
        <span className="mood-tick" aria-hidden="true">{mood === item.id && <Check size={12} />}</span>
      </label>)}</div>
    </fieldset>
    <p className="mood-caption" aria-live="polite">{mood ? descriptions[mood] : 'Choose the feeling closest to yours.'}</p>
    {mood && <button type="button" className="feeling-toggle" aria-haspopup="dialog" onClick={() => setFeelingsOpen(true)}>{feelings.length ? `Feeling: ${feelings.join(', ')}` : 'Find a more specific feeling'} <span>optional</span><ArrowRight size={16} /></button>}
    {feelingsOpen && mood && <Panel title="Put a name to it" onClose={() => setFeelingsOpen(false)}><p className="feeling-intro">Feelings can be mixed. Choose any words that fit, or skip this step.</p><div className="feeling-choices">{feelingIdeas[mood].map(feeling => <button type="button" key={feeling} aria-pressed={feelings.includes(feeling)} onClick={() => setFeelings(current => current.includes(feeling) ? current.filter(item => item !== feeling) : [...current, feeling])}>{feeling}{feelings.includes(feeling) && <Check size={14} />}</button>)}</div><p className="feeling-hint">You can also add your own words under “Add a reason”.</p><button type="button" className="primary-button feeling-done" onClick={() => setFeelingsOpen(false)}>Done <Check size={18} /></button></Panel>}
    <button type="button" className="reason-toggle" aria-expanded={detailsOpen} aria-controls="checkin-reasons" disabled={saving} onClick={() => setDetailsOpen(current => !current)}><span>{detailsOpen ? 'Your reason' : reasons.length || note ? 'Edit your reason' : 'Add a reason'} <span>optional</span></span><ChevronDown size={17} /></button>
    {detailsOpen && <Panel title="Your reason" onClose={() => setDetailsOpen(false)}><fieldset id="checkin-reasons" className="reason-fieldset">
      <legend>What’s behind it? <span>optional</span></legend>
      <div className="reason-library-heading"><span>Your collection</span>{onRemoveReason && <button className="text-button" type="button" onClick={() => setEditing(value => !value)}>{editing ? 'Finish editing' : 'Edit reasons'}</button>}</div>
      <div className="reason-library">{savedReasons.map(reason => {
        const preset = REASONS.includes(reason)
        const selected = preset ? reasons.includes(reason) : note.toLowerCase().split(/,\s*/).includes(reason.toLowerCase())
        return <span className="reason-chip" key={reason}><button type="button" disabled={saving} aria-pressed={selected} onClick={() => {
          if (preset) setReasons(current => current.includes(reason) ? current.filter(item => item !== reason) : [...current, reason])
          else if (!selected) setNote(current => { const next = current.trim() ? `${current.trim()}, ${reason.toLowerCase()}` : reason; return next.length <= 500 ? next : current })
          else setNote(current => current.split(/,\s*/).filter(item => item.toLowerCase() !== reason.toLowerCase()).join(', '))
        }}>{reason}</button>{editing && <button type="button" className="reason-remove" aria-label={`Delete reason ${reason}`} onClick={() => onRemoveReason?.(reason)}><X size={14} /></button>}</span>
      })}</div>
      {onAddReason && <div className="add-reason-row"><label className="sr-only" htmlFor="new-reason">New reusable reason</label><input id="new-reason" value={newReason} maxLength={80} placeholder="Add a reason of your own" onChange={event => setNewReason(event.target.value)} onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); if (newReason.trim()) { onAddReason(newReason); setNewReason('') } } }} /><button type="button" className="icon-button" aria-label="Add reusable reason" disabled={!newReason.trim()} onClick={() => { onAddReason(newReason); setNewReason('') }}><Plus size={20} /></button></div>}
      <label className="sr-only" htmlFor="custom-reason">Your own reason</label>
      <textarea id="custom-reason" disabled={saving} placeholder="Or put it in your own words…" maxLength={500} value={note} onChange={event => setNote(event.target.value)} rows={2} />
      <div className="field-footnote"><span>New words are remembered after saving.</span><span>{note.length}/500</span></div>
    </fieldset><button type="button" className="primary-button reason-done" onClick={() => setDetailsOpen(false)}>Done <Check size={18} /></button></Panel>}
    {formError && <p role="alert" className="error-message">{formError}</p>}
    <button className="primary-button save-checkin" disabled={!mood || saving} type="submit">{saving ? 'Saving…' : 'Save this moment'} <ArrowRight size={20} /></button>
    <p className="save-footnote">No perfect answers. Just a moment for you.</p>
  </form>
}
