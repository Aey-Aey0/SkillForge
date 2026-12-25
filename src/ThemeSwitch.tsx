import NavigationIcon from './NavigationIcon'
import type { Theme } from './useTheme'

type ThemeSwitchProps = {
  theme: Theme
  compact: boolean
}

export default function ThemeSwitch({ theme, compact }: ThemeSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme.dark}
      title={theme.dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="nav-item group cursor-pointer"
      onClick={theme.toggle}
    >
      <NavigationIcon name="moon" />
      <span className={compact ? 'sr-only' : 'wrap-anywhere'}>Dark mode</span>
      {!compact && (
        <span
          aria-hidden="true"
          className="ml-auto flex w-9 shrink-0 rounded-full bg-(--track) p-1 group-aria-checked:bg-(--primary)"
        >
          <span className="size-3 rounded-full bg-(--surface) shadow-sm group-aria-checked:translate-x-4 motion-safe:transition-transform" />
        </span>
      )}
    </button>
  )
}
