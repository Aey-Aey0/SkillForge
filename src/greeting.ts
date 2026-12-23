import { useEffect, useState } from 'react'
import { dailyMessages } from './headerData'

export function getGreeting(now: Date) {
  const hour = now.getHours()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')

  return {
    date: now.toLocaleDateString('en-US', { dateStyle: 'full' }),
    dateTime: `${now.getFullYear()}-${month}-${day}`,
    greeting: hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening',
    message: dailyMessages[now.getDay()],
  }
}

export function useGreeting() {
  const [current, setCurrent] = useState(() => getGreeting(new Date()))

  useEffect(() => {
    let timer: number | undefined

    function refresh() {
      window.clearTimeout(timer)
      if (document.hidden) return

      const now = new Date()
      setCurrent(getGreeting(now))

      // Schedule the next local noon, evening or midnight, even across clock changes.
      const next = new Date(now)
      const hour = now.getHours()
      next.setHours(hour < 12 ? 12 : hour < 18 ? 18 : 24, 0, 0, 0)
      timer = window.setTimeout(refresh, next.getTime() - now.getTime())
    }

    refresh()
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  return current
}
