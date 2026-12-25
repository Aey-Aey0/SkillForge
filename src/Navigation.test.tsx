import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import Navigation from './Navigation'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test('the compact sidebar keeps the current page, labels and due count', () => {
  render(<Navigation reviewsDue={3} />)
  const toggle = screen.getByRole('button', { name: 'Collapse sidebar' })
  fireEvent.click(toggle)
  expect(toggle.getAttribute('aria-expanded')).toBe('false')
  const nav = within(screen.getByRole('navigation'))
  expect(nav.getByRole('link', { name: 'Dashboard', current: 'page' }).getAttribute('href')).toBe('#dashboard')
  expect(nav.getByRole('button', { name: 'Review, 3 due' }).textContent).toContain('3')
  for (const name of ['Review, 3 due', 'Progress', 'Settings']) {
    expect(nav.getByRole('button', { name }).matches(':disabled')).toBe(true)
  }
  fireEvent.click(screen.getByRole('button', { name: 'Expand sidebar' }))
  expect(toggle.getAttribute('aria-expanded')).toBe('true')
})

function renderMobileMenu() {
  const media = Object.assign(new EventTarget(), { matches: false })
  vi.stubGlobal('matchMedia', () => media)
  render(<Navigation reviewsDue={3} />)
  const opener = screen.getByRole('button', { name: 'Open menu' })
  const dialog = screen.getByRole('dialog', { hidden: true })
  // jsdom lacks the native dialog methods. Browser checks cover Escape and focus restoration.
  Object.assign(dialog, {
    showModal() { dialog.setAttribute('open', '') },
    close() {
      dialog.removeAttribute('open')
      fireEvent(dialog, new Event('close'))
    },
  })
  return { media, opener, dialog }
}

test('only a backdrop click, Close or a navigation link dismisses the drawer on click', () => {
  const { opener, dialog } = renderMobileMenu()
  const menu = within(dialog)
  for (const target of [
    () => dialog,
    () => menu.getByRole('button', { name: 'Close menu' }),
    () => menu.getByRole('link', { name: 'Dashboard' }),
  ]) {
    fireEvent.click(opener)
    expect(opener.getAttribute('aria-expanded')).toBe('true')
    fireEvent.click(menu.getByRole('navigation'))
    expect(dialog.hasAttribute('open')).toBe(true)
    fireEvent.click(target())
    expect(dialog.hasAttribute('open')).toBe(false)
    expect(opener.getAttribute('aria-expanded')).toBe('false')
  }
})

test('Tab wraps both ways and resizing moves focus to the visible menu control', () => {
  const { media, opener, dialog } = renderMobileMenu()
  fireEvent.click(opener)
  const close = within(dialog).getByRole('button', { name: 'Close menu' })
  const dashboard = within(dialog).getByRole('link')
  close.focus()
  fireEvent.keyDown(close, { key: 'Tab', shiftKey: true })
  expect(document.activeElement).toBe(dashboard)
  fireEvent.keyDown(dashboard, { key: 'Tab' })
  expect(document.activeElement).toBe(close)
  act(() => { media.dispatchEvent(Object.assign(new Event('change'), { matches: true })) })
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Collapse sidebar' }))
  act(() => { media.dispatchEvent(Object.assign(new Event('change'), { matches: false })) })
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Open menu' }))
  expect(screen.queryByRole('dialog')).toBeNull()
})
