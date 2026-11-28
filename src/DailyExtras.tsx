import { lazy, Suspense, useState } from 'react'
import { ArrowRight, BookOpen, Puzzle } from 'lucide-react'
import Panel from './Panel'
import { puzzleForDay } from './puzzles'
import { storyForDay } from './stories'

const DailyPuzzle = lazy(() => import('./DailyPuzzle'))
const MemoryGame = lazy(() => import('./MemoryGame'))

export default function DailyExtras({ now }: { now: Date }) {
  const [open, setOpen] = useState<'story' | 'puzzle' | 'memory' | null>(null)
  const [endingOpen, setEndingOpen] = useState(false)
  const story = storyForDay(now)
  const puzzle = puzzleForDay(now)
  return <>
    <div className="lifts-extras">
      <button type="button" className="extra-card" aria-haspopup="dialog" onClick={() => { setEndingOpen(false); setOpen('story') }}><BookOpen size={21} strokeWidth={1.7} /><span><strong>Today’s story</strong><small>{story.teaser}</small></span><ArrowRight size={18} /></button>
      <button type="button" className="extra-card" aria-haspopup="dialog" onClick={() => setOpen('puzzle')}><Puzzle size={21} strokeWidth={1.7} /><span><strong>Little puzzle</strong><small>Unscramble {puzzle.scrambled}</small></span><ArrowRight size={18} /></button>
      <button type="button" className="extra-card memory-card" aria-haspopup="dialog" onClick={() => setOpen('memory')}><Puzzle size={21} strokeWidth={1.7} /><span><strong>Pair & pause</strong><small>Six pairs. Your own pace.</small></span><ArrowRight size={18} /></button>
    </div>
    {open === 'story' && <Panel title="A little story for today" onClose={() => setOpen(null)}><article className="story-reading"><h3>{story.title}</h3><p>{story.setup}</p>{endingOpen ? <p className="story-ending" role="status">{story.ending}</p> : <button type="button" className="primary-button" onClick={() => setEndingOpen(true)}>Read the ending <ArrowRight size={18} /></button>}<small>A new daily pick tomorrow. A little humour, whenever you need it.</small></article></Panel>}
    {open === 'puzzle' && <Panel title="Today’s little puzzle" onClose={() => setOpen(null)}><Suspense fallback={<p role="status">Opening your puzzle…</p>}><DailyPuzzle now={now} /></Suspense></Panel>}
    {open === 'memory' && <Panel title="Pair & pause" onClose={() => setOpen(null)}><Suspense fallback={<p role="status">Opening your game…</p>}><MemoryGame now={now} /></Suspense></Panel>}
  </>
}
