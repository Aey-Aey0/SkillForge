import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import MobileMenu from './MobileMenu'
import NavigationIcon from './NavigationIcon'
import NavigationPanel from './NavigationPanel'
import { useTheme } from './useTheme'

export default function Navigation({ reviewsDue }: { reviewsDue: number }) {
  const theme = useTheme()
  // Match Tailwind's lg breakpoint, including the browser's default font size.
  const [desktopQuery] = useState(() => window.matchMedia?.('(min-width: 64rem)'))
  const [desktop, setDesktop] = useState(desktopQuery?.matches ?? true)
  const [compact, setCompact] = useState(false)
  const region = useRef<HTMLDivElement>(null)
  const restoreFocus = useRef(false)

  useEffect(() => {
    function changeLayout(event: MediaQueryListEvent) {
      restoreFocus.current = region.current?.contains(document.activeElement) ?? false
      setDesktop(event.matches)
    }
    desktopQuery?.addEventListener('change', changeLayout)
    return () => desktopQuery?.removeEventListener('change', changeLayout)
  }, [desktopQuery])

  useLayoutEffect(() => {
    if (restoreFocus.current) {
      region.current?.querySelector('button')?.focus()
      restoreFocus.current = false
    }
  }, [desktop])

  const action = compact ? 'Expand sidebar' : 'Collapse sidebar'
  return (
    <div ref={region} className="shrink-0">
      {desktop ? (
        <aside className={`sticky top-0 h-dvh ${compact ? 'w-20' : 'w-56'}`}>
          <NavigationPanel reviewsDue={reviewsDue} compact={compact} theme={theme}>
            <button
              type="button" className="nav-control aria-[expanded=false]:rotate-180"
              aria-controls="navigation" aria-expanded={!compact} aria-label={action} title={action}
              onClick={() => setCompact(!compact)}
            >
              <NavigationIcon name="panel" />
            </button>
          </NavigationPanel>
        </aside>
      ) : (
        <MobileMenu reviewsDue={reviewsDue} theme={theme} />
      )}
    </div>
  )
}
