import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import App from './App'

afterEach(cleanup)

test('shows SkillForge as the main page heading', () => {
  render(<App />)

  const main = screen.getByRole('main')
  const heading = within(main).getByRole('heading', { level: 1 })
  expect(heading.textContent).toBe('SkillForge')
})
