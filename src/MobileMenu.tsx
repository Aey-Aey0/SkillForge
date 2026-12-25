import { useRef, useState, type KeyboardEvent } from 'react'
import Brand from './Brand'
import NavigationIcon from './NavigationIcon'
import NavigationPanel from './NavigationPanel'
import type { Theme } from './useTheme'

function containTab(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== 'Tab') return
  const controls = event.currentTarget.querySelectorAll<HTMLElement>(':is(button:enabled, a[href])')
  const first = controls[0]
  const last = controls[controls.length - 1]
  if (event.target === (event.shiftKey ? first : last)) {
    event.preventDefault()
    const next = event.shiftKey ? last : first
    next.focus()
  }
}

export default function MobileMenu({ reviewsDue, theme }: { reviewsDue: number; theme: Theme }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)

  function openMenu() {
    dialog.current?.showModal()
    closeButton.current?.focus()
    setOpen(true)
  }

  function closeMenu() {
    dialog.current?.close()
  }

  return (
    <div className="@container flex items-center gap-2 border-b border-(--border) bg-(--surface) px-4 py-2 sm:px-6">
      <button
        type="button" className="nav-control" aria-label="Open menu"
        aria-expanded={open} aria-controls="mobile-menu" aria-haspopup="dialog" onClick={openMenu}
      >
        <NavigationIcon name="menu" />
      </button>
      <Brand />
      <dialog
        id="mobile-menu" ref={dialog} aria-label="SkillForge navigation"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent text-(--primary)"
        onClose={() => setOpen(false)}
        onKeyDown={containTab}
        onClick={event => {
          if (event.target === event.currentTarget) closeMenu()
        }}
      >
        <NavigationPanel reviewsDue={reviewsDue} theme={theme} onNavigate={closeMenu}>
          <button ref={closeButton} type="button" className="nav-control" aria-label="Close menu" onClick={closeMenu}>
            <NavigationIcon name="close" />
          </button>
        </NavigationPanel>
      </dialog>
    </div>
  )
}
