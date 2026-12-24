export default function PixelSky() {
  return (
    <div aria-hidden="true" className="pixel-sky pointer-events-none absolute inset-0 -z-10">
      <svg
        className="clouds absolute right-0 bottom-0 h-full w-3/5"
        viewBox="0 0 660 250"
        preserveAspectRatio="none"
        fill="currentColor"
        shapeRendering="crispEdges"
      >
        <path d="M145 56h10v-7h10v-9h20v7h10v5h12v4zM570 130h9v-5h9v-7h14v7h9v5z" />
        <path opacity=".5" d="M80 250v-14h37v-12h28v-14h38v9h24v10h18v10h70v11zm335 0v-14h48v-17h38v-14h24v-16h14v-23h15v-12h54v9h17v14h35v83z" />
        <path d="M0 250v-4h22v-9h16v-12h16v-13h32v8h15v12h13v9h36v-7h22v-6h24v9h18v6h45v7zm392 0v-6h18v-8h18v-13h24v-12h15v-10h32v9h14v13h19v-16h19v-15h16v-14h17v-6h47v8h29v70z" />
      </svg>
      <div className="sky-robot absolute">
        <svg className="sparkle-layer absolute w-full" viewBox="0 0 44 36" shapeRendering="crispEdges">
          <path className="sky-sparkles" fill="currentColor" d="M1 12h1v-1h1v1h1v1H3v1H2v-1H1zM34 3h1V2h1v1h1v1h-1v1h-1V4h-1zM40 21h1v-1h1v1h1v1h-1v1h-1v-1h-1z" />
          <path fill="var(--robot-outline)" d="M5 27h1v-1h1v1h1v1H7v1H6v-1H5zM11 4h1v1h-1zM38 13h1v1h-1z" />
        </svg>
        <svg className="robot-body w-full" viewBox="0 0 44 36" shapeRendering="crispEdges">
          <g transform="translate(9 5)" fill="var(--robot-outline)">
            <path d="M11 0h4v4h-1v1h8v1h1v2h1v2h2v7h-2v2h-1v2h-1v4h-4v1h-2v1h-6v-1H8v-1H4v-4H3v-2H2v-2H0v-7h2V8h1V6h1V5h8V4h-1z" />
            <path fill="var(--robot-armor)" d="M5 6h16v1h1v1h1v10h-1v1h-1v1H5v-1H4v-1H3V8h1V7h1zM5 21h2v3H5zm14 0h2v3h-2zM9 21h8v4h-2v1h-4v-1H9z" />
            <path fill="var(--robot-trim)" d="M1 11h1v5H1zm23 0h1v5h-1zM6 17h14v2H6zm5 6h4v1h-4z" />
            <path fill="var(--robot-face)" d="M6 9h14v1h2v6h-2v1H6v-1H4v-6h2z" />
            <path fill="var(--robot-eyes)" d="M12 1h2v2h-2zM11 14h1v1h-1zm1 1h2v1h-2zm2-1h1v1h-1z" />
            <path className="robot-eyes" fill="var(--robot-eyes)" d="M8 12h2v3H8zm8 0h2v3h-2z" />
          </g>
        </svg>
      </div>
    </div>
  )
}
