import { useState } from 'react'
import { puzzleForDay } from './puzzles'
export { puzzleForDay } from './puzzles'

export default function DailyPuzzle({ now }: { now: Date }) {
  const puzzle = puzzleForDay(now)
  const [guess, setGuess] = useState('')
  const [done, setDone] = useState(false)
  const [tried, setTried] = useState(false)
  const [hint, setHint] = useState(false)
  return <section className="daily-puzzle"><p>Move these letters into a word:</p><div className="puzzle-letters" aria-label={`Scrambled letters ${puzzle.scrambled}`}>{puzzle.scrambled}</div><p className="puzzle-clue">Clue: {puzzle.clue}</p><button className="text-button puzzle-hint" type="button" onClick={() => setHint(true)} disabled={hint}>{hint ? `Starts with ${puzzle.answer[0]}` : 'Show a hint'}</button><form onSubmit={event => { event.preventDefault(); setTried(true); if (guess.trim().toUpperCase() === puzzle.answer) setDone(true) }}><label htmlFor="puzzle-guess">Your answer</label><input id="puzzle-guess" value={guess} onChange={event => { setGuess(event.target.value); setTried(false) }} maxLength={puzzle.answer.length} autoComplete="off" disabled={done} placeholder="Type the word" /><button className="primary-button" type="submit" disabled={done || !guess.trim()}>{done ? 'Solved!' : 'Check answer'}</button></form>{tried && <p role="status">{done ? 'Nice one. Come back tomorrow for a new word.' : 'Not quite. Try another arrangement.'}</p>}</section>
}
