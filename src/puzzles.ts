const WORDS = [
  { answer: 'SMILE', clue: 'A happy expression' },
  { answer: 'PAUSE', clue: 'A brief break' },
  { answer: 'LIGHT', clue: 'What a lamp gives' },
  { answer: 'WATER', clue: 'Something to drink' },
  { answer: 'PLANT', clue: 'A leafy living thing' },
  { answer: 'DREAM', clue: 'A story during sleep' },
  { answer: 'BLOOM', clue: 'A flower opening up' },
  { answer: 'OCEAN', clue: 'A very large body of salt water' },
  { answer: 'BRAVE', clue: 'Acting despite feeling afraid' },
  { answer: 'MUSIC', clue: 'Melody and rhythm together' },
  { answer: 'FRESH', clue: 'New and full of life' },
  { answer: 'CLOUD', clue: 'A floating shape in the sky' },
  { answer: 'PEACE', clue: 'A sense of calm' },
  { answer: 'LAUGH', clue: 'What a good joke may invite' },
] as const
export function puzzleForDay(now: Date) {
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000)
  const puzzle = WORDS[day % WORDS.length]
  return { ...puzzle, scrambled: puzzle.answer.slice(2) + puzzle.answer.slice(0, 2) }
}
