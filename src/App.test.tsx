import { act, cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App'

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2026, 11, 22, 11, 59))
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.useRealTimers()
})

test('shows the streak and explains why Continue cannot receive focus', () => {
  render(<App />)
  const main = within(screen.getByRole('main'))
  expect(main.getByText('5-day streak')).toBeDefined()
  const button = main.getByRole('button', {
    name: 'Continue: Two pointers',
    description: 'Lesson coming soon',
  })
  expect(button.matches(':disabled')).toBe(true)
  button.focus()
  expect(document.activeElement).not.toBe(button)
})

test('updates the greeting at local noon and 6 PM without a reload', () => {
  render(<App />)
  const heading = screen.getByRole('heading', { level: 1 })
  expect(heading.textContent).toBe('Good morning, AA')
  act(() => { vi.advanceTimersByTime(60_000) })
  expect(heading.textContent).toBe('Good afternoon, AA')
  act(() => { vi.advanceTimersByTime((6 * 60 - 1) * 60_000) })
  expect(heading.textContent).toBe('Good afternoon, AA')
  act(() => { vi.advanceTimersByTime(60_000) })
  expect(heading.textContent).toBe('Good evening, AA')
})

test('shows the Manila date at 7 AM while UTC is still on the previous day', () => {
  vi.setSystemTime(new Date('2026-12-23T07:00:00+08:00'))
  render(<App />)

  const date = screen.getByRole('time')
  expect(date.textContent).toBe('Wednesday, December 23, 2026')
  expect(date.getAttribute('datetime')).toBe('2026-12-23')
})

test('changes the date, greeting and message together at local midnight', () => {
  vi.setSystemTime(new Date(2026, 11, 22, 23, 59, 59))
  render(<App />)
  const date = screen.getByRole('time')
  expect(date.textContent).toBe('Tuesday, December 22, 2026')
  expect(screen.getByText(/Pick up where you left off/)).toBeDefined()
  act(() => { vi.advanceTimersByTime(1000) })
  expect(date.textContent).toBe('Wednesday, December 23, 2026')
  expect(date.getAttribute('datetime')).toBe('2026-12-23')
  expect(screen.getByRole('heading').textContent).toBe('Good morning, AA')
  expect(screen.getByText('Trace each step before you run the code.')).toBeDefined()
})

test('refreshes on return and removes the timer and listener on unmount', () => {
  const hidden = vi.spyOn(document, 'hidden', 'get')
  const { unmount } = render(<App />)
  const changeVisibility = (isHidden: boolean) => {
    hidden.mockReturnValue(isHidden)
    act(() => { document.dispatchEvent(new Event('visibilitychange')) })
  }

  changeVisibility(true)
  expect(vi.getTimerCount()).toBe(0)
  vi.setSystemTime(new Date(2026, 11, 23, 18))
  changeVisibility(false)
  expect(screen.getByRole('heading').textContent).toBe('Good evening, AA')
  expect(screen.getByRole('time').textContent).toBe('Wednesday, December 23, 2026')
  expect(vi.getTimerCount()).toBe(1)
  unmount()
  changeVisibility(false)
  expect(vi.getTimerCount()).toBe(0)
})
