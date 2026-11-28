import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import OpeningJournal from './OpeningJournal'
it('presents ordinary startup without recovery or sign-out actions', () => {
  render(<OpeningJournal />)
  expect(screen.getByRole('status')).toHaveTextContent('Opening your journal…')
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('A little space.Just for you.')
  expect(screen.queryByRole('button')).not.toBeInTheDocument()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})
