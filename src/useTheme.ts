import { useEffect, useLayoutEffect, useState } from 'react'

export function useTheme() {
  const [preference] = useState(() => window.matchMedia?.('(prefers-color-scheme: dark)'))
  const [systemDark, setSystemDark] = useState(preference?.matches ?? false)
  const [override, setOverride] = useState<boolean | null>(null)
  const dark = override ?? systemDark

  useEffect(() => {
    if (!preference || override !== null) return
    function onChange(event: MediaQueryListEvent) {
      setSystemDark(event.matches)
    }
    preference.addEventListener('change', onChange)
    return () => preference.removeEventListener('change', onChange)
  }, [preference, override])

  useLayoutEffect(() => {
    if (override === null) return
    const root = document.documentElement
    root.style.colorScheme = override ? 'dark' : 'light'
    return () => { root.style.removeProperty('color-scheme') }
  }, [override])

  return { dark, toggle: () => setOverride(!dark) }
}

export type Theme = ReturnType<typeof useTheme>
