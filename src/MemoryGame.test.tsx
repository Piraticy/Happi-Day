import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import MemoryGame, { memoryDeck } from './MemoryGame'
it('creates a stable daily deck with six pairs and accepts matches without extra flips', () => {
  vi.useFakeTimers()
  try {
    const date = new Date(2026, 10, 28)
    const deck = memoryDeck(date)
    expect(memoryDeck(date)).toEqual(deck)
    expect(new Set(deck).size).toBe(6)
    for (const value of new Set(deck)) expect(deck.filter(item => item === value)).toHaveLength(2)
    render(<MemoryGame now={date} />)
    const a = 0, b = deck.indexOf(deck[a], 1)
    fireEvent.click(screen.getByRole('button', { name: `Tile ${a + 1}: face down` }))
    fireEvent.click(screen.getByRole('button', { name: `Tile ${b + 1}: face down` }))
    expect(screen.getAllByRole('button', { name: /face down/ }).every(button => button.hasAttribute('disabled'))).toBe(true)
    act(() => vi.advanceTimersByTime(300))
    expect(screen.getByRole('status')).toHaveTextContent('1 of 6 pairs · 1 turn')
    fireEvent.click(screen.getByRole('button', { name: 'Start again' }))
    expect(screen.getAllByRole('button', { name: /face down/ })).toHaveLength(12)
  } finally { vi.useRealTimers() }
})
