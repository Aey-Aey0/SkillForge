const paths = {
  menu: 'M3 5h18M3 12h18M3 19h18',
  close: 'M5 5l14 14M19 5 5 19',
  moon: 'M21 14a9.5 9.5 0 0 1-11-11 9.2 9.2 0 1 0 11 11Z',
  panel: 'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM9 4v16m7-11-3 3 3 3',
  dashboard: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  review: 'M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v5l4 2',
  progress: 'M5 20v-6m7 6V9m7 11V4',
  settings: 'M10 2h4l.7 2.5 2.1 1.2 2.5-.6 2 3.5-1.8 1.9v3l1.8 1.9-2 3.5-2.5-.6-2.1 1.2L14 22h-4l-.7-2.5-2.1-1.2-2.5.6-2-3.5 1.8-1.9v-3L2.7 8.6l2-3.5 2.5.6 2.1-1.2zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
}

export default function NavigationIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true" className="size-5 shrink-0" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
