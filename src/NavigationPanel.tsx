import type { ReactNode } from 'react'
import Brand from './Brand'
import NavigationIcon from './NavigationIcon'
import ThemeSwitch from './ThemeSwitch'
import type { Theme } from './useTheme'

type NavigationPanelProps = {
  reviewsDue: number
  theme: Theme
  compact?: boolean
  onNavigate?: () => void
  children: ReactNode
}

export default function NavigationPanel({
  reviewsDue, theme, compact = false, onNavigate, children,
}: NavigationPanelProps) {
  const label = compact ? 'sr-only' : 'wrap-anywhere'

  return (
    <nav
      id="navigation" aria-label="Main" data-compact={compact}
      className="flex h-full flex-col gap-1 overflow-y-auto border-r border-(--border) bg-(--surface) px-4 py-[min(1.5rem,3.5dvh)]"
    >
      <div className={compact ? 'mb-4 flex flex-col items-center gap-3' : 'mb-[min(1.5rem,3.5dvh)] flex items-center justify-between gap-1 pl-1'}>
        <Brand compact={compact} />
        {children}
      </div>
      <a className="nav-item" href="#dashboard" aria-current="page" onClick={onNavigate} title="Dashboard">
        <NavigationIcon name="dashboard" />
        <span className={label}>Dashboard</span>
      </a>
      <button className="nav-item" type="button" disabled title="Review" aria-label={`Review, ${reviewsDue} due`}>
        <NavigationIcon name="review" />
        <span className={label}>Review</span>
        <span className={`rounded-lg border border-(--border) bg-(--page) text-center text-xs text-(--primary) ${compact ? 'absolute -top-1 -right-1 min-w-5' : 'ml-auto min-w-6 py-0.5'}`}>
          {reviewsDue}
        </span>
      </button>
      <button className="nav-item" type="button" disabled title="Progress">
        <NavigationIcon name="progress" />
        <span className={label}>Progress</span>
      </button>
      <div className="mt-auto pt-[min(2rem,4dvh)]">
        <div className="grid gap-1 border-t border-(--border) pt-[min(1rem,2dvh)]">
          <button className="nav-item" type="button" disabled title="Settings">
            <NavigationIcon name="settings" />
            <span className={label}>Settings</span>
          </button>
          <ThemeSwitch theme={theme} compact={compact} />
        </div>
      </div>
    </nav>
  )
}
