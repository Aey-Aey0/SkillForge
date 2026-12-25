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

function mockPreferences(desktop: boolean, dark: boolean) {
  const layout = Object.assign(new EventTarget(), { matches: desktop })
  const scheme = Object.assign(new EventTarget(), { matches: dark })
  vi.stubGlobal('matchMedia', (query: string) =>
    query === '(prefers-color-scheme: dark)' ? scheme : layout,
  )
  return { layout, scheme }
}

function changePreference(media: EventTarget, matches: boolean) {
  act(() => { media.dispatchEvent(Object.assign(new Event('change'), { matches })) })
}

test('Dark mode follows the system until a manual choice and works in the compact sidebar', () => {
  const { scheme } = mockPreferences(true, true)
  const { unmount } = render(<Navigation reviewsDue={3} />)
  const root = document.documentElement
  const control = screen.getByRole('switch', { name: 'Dark mode', checked: true })
  changePreference(scheme, false)
  expect(control.getAttribute('aria-checked')).toBe('false')
  fireEvent.click(control)
  expect(root.style.colorScheme).toBe('dark')
  changePreference(scheme, true)
  changePreference(scheme, false)
  fireEvent.click(screen.getByRole('button', { name: 'Collapse sidebar' }))
  fireEvent.click(screen.getByRole('switch', { name: 'Dark mode', checked: true }))
  expect(root.style.colorScheme).toBe('light')
  expect(control.getAttribute('aria-checked')).toBe('false')
  unmount()
  expect(root.style.colorScheme).toBe('')
})

function renderMobileMenu() {
  const { layout } = mockPreferences(false, false)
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
  return { layout, opener, dialog }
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

test('Tab wraps through Dark mode and resizing keeps the choice and moves focus', () => {
  const { layout, opener, dialog } = renderMobileMenu()
  fireEvent.click(opener)
  const close = within(dialog).getByRole('button', { name: 'Close menu' })
  const toggle = within(dialog).getByRole('switch', { name: 'Dark mode', checked: false })
  expect(document.activeElement).toBe(close)
  fireEvent.keyDown(close, { key: 'Tab', shiftKey: true })
  expect(document.activeElement).toBe(toggle)
  fireEvent.click(toggle)
  expect(dialog.hasAttribute('open')).toBe(true)
  expect(document.documentElement.style.colorScheme).toBe('dark')
  fireEvent.keyDown(toggle, { key: 'Tab' })
  expect(document.activeElement).toBe(close)
  changePreference(layout, true)
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Collapse sidebar' }))
  expect(screen.getByRole('switch', { name: 'Dark mode', checked: true })).toBeDefined()
  changePreference(layout, false)
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Open menu' }))
  expect(screen.queryByRole('dialog')).toBeNull()
})
