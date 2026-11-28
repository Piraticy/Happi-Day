import { useEffect, useState } from 'react'
import { Heart, Sun, Moon, Flower2, Leaf, Star } from 'lucide-react'
const SYMBOLS = [Heart, Sun, Moon, Flower2, Leaf, Star]
const NAMES = ['Heart', 'Sun', 'Moon', 'Flower', 'Leaf', 'Star']
export function memoryDeck(now: Date) {
  let seed = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000)
  const deck = Array.from({ length: 12 }, (_, index) => index % 6)
  for (let index = deck.length - 1; index > 0; index--) { seed = (seed * 1664525 + 1013904223) >>> 0; const other = seed % (index + 1); [deck[index], deck[other]] = [deck[other], deck[index]] }
  return deck
}
export default function MemoryGame({ now }: { now: Date }) {
  const [deck] = useState(() => memoryDeck(now))
  const [flipped, setFlipped] = useState<number[]>([])
  const [matched, setMatched] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  useEffect(() => {
    if (flipped.length !== 2) return
    const [a, b] = flipped
    const match = deck[a] === deck[b]
    const timer = setTimeout(() => { if (match) setMatched(current => [...current, a, b]); setFlipped([]) }, match ? 250 : 850)
    return () => clearTimeout(timer)
  }, [flipped, deck])
  return <section className="memory-game"><p>Find the matching pairs. No timer, no rush.</p><div className="memory-score" role="status">{matched.length / 2} of 6 pairs · {moves} {moves === 1 ? 'turn' : 'turns'}{matched.length === 12 && ' · Beautifully done!'}</div><div className="memory-grid">{deck.map((symbol, index) => {
    const Icon = SYMBOLS[symbol], visible = flipped.includes(index) || matched.includes(index)
    return <button type="button" className={visible ? 'is-flipped' : ''} key={index} aria-label={`Tile ${index + 1}${visible ? `: ${NAMES[symbol]}` : ': face down'}`} disabled={visible || flipped.length === 2} onClick={() => { setFlipped(current => [...current, index]); if (flipped.length === 1) setMoves(value => value + 1) }}>{visible ? <Icon size={28} /> : <span aria-hidden="true">?</span>}</button>
  })}</div><button className="text-button" type="button" onClick={() => { setFlipped([]); setMatched([]); setMoves(0) }}>Start again</button></section>
}
