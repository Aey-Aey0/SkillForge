import { useGreeting } from './greeting'
import PixelSky from './PixelSky'

type GreetingBannerProps = {
  name: string
  streakDays: number
  lesson: string
}

export default function GreetingBanner({ name, streakDays, lesson }: GreetingBannerProps) {
  const { date, dateTime, greeting, message } = useGreeting()

  return (
    <header className="greeting-banner relative isolate overflow-hidden rounded-3xl p-4 sm:p-6 lg:p-8">
      <PixelSky />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <time dateTime={dateTime} className="flex-[1_1_8rem] text-sm text-balance text-(color:--sky-copy)">
          {date}
        </time>
        <span className="streak inline-flex items-center gap-1 rounded-full bg-(--surface) px-2 py-1 text-xs font-medium sm:gap-2 sm:px-4 sm:py-2 sm:text-sm">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="var(--flame)">
            <path d="M10 1c1 5-4 5-3 10-2-1-2-3-2-5-5 7-1 13 5 13 8 0 10-11 0-18Z" />
            <path fill="var(--surface)" d="M10 17c-4 0-3-4 0-7 0 2 3 3 3 5 0 1-1 2-3 2Z" />
          </svg>
          {streakDays}-day streak
        </span>
      </div>
      <div className="greeting-copy mt-2 wrap-anywhere">
        <h1 id="dashboard" tabIndex={-1} className="scroll-mt-32 text-[clamp(1.75rem,1.25rem+2vw,3rem)] leading-tight font-semibold tracking-tight">
          {greeting}, {name}
        </h1>
        <p className="mt-2 text-base text-(color:--sky-copy)">{message}</p>
      </div>
      <div className="lesson-action mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="button"
          disabled
          aria-describedby="lesson-status"
          className="inline-flex min-h-11 max-w-full cursor-not-allowed items-center gap-2 rounded-xl bg-(--primary) px-3 py-2 text-sm font-medium text-(color:--surface) sm:px-4"
        >
          <span className="wrap-anywhere">Continue: {lesson}</span>
          <svg aria-hidden="true" className="size-[1em] shrink-0" viewBox="0 0 16 16" fill="none">
            <path d="M1 8h13m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
        <p id="lesson-status" className="text-sm text-(color:--sky-copy)">Lesson coming soon</p>
      </div>
    </header>
  )
}
