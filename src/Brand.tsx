export default function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-2 text-xl font-bold tracking-tight">
      <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 shrink-0" fill="currentColor">
        <rect width="32" height="32" rx="9" />
        <path fill="var(--surface)" d="M5 11.5 16 6l11 5.5L16 17z" />
        <path d="m6 16 10 5 10-5M6 21l10 5 10-5" fill="none" stroke="var(--surface)" strokeWidth="2.5" />
      </svg>
      <span className={compact ? 'sr-only' : 'wrap-anywhere @max-[12rem]:sr-only'}>SkillForge</span>
    </div>
  )
}
