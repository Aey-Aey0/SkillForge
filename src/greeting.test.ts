import { expect, test } from 'vitest'
import { getGreeting } from './greeting'

test('each local weekday has its own message that repeats next week', () => {
  const week = Array.from({ length: 7 }, (_, i) => new Date(2026, 0, 4 + i))
  const messages = week.map(date => getGreeting(date).message)
  expect(new Set(messages).size).toBe(7)
  expect(messages.every(message => message.trim().length > 0)).toBe(true)
  expect(getGreeting(new Date(2026, 0, 11, 23, 59)).message).toBe(messages[0])
})
