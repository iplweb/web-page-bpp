"use client"

import { useId, useState, type ReactNode } from "react"

/** Liczba z dymkiem: pojawia się po najechaniu, dotknięciu i z klawiatury, a Escape go zamyka. */
export function LiczbaZData({ children, dymek }: { children: ReactNode; dymek: string }) {
  const id = useId()
  const [widac, setWidac] = useState(false)
  return (
    <div className="relative w-fit" onMouseEnter={() => setWidac(true)} onMouseLeave={() => setWidac(false)}>
      <button
        type="button"
        aria-describedby={id}
        onFocus={() => setWidac(true)}
        onBlur={() => setWidac(false)}
        onClick={() => setWidac(true)}
        onKeyDown={(e) => e.key === "Escape" && setWidac(false)}
        className="cursor-help text-2xl font-bold underline decoration-dotted decoration-2 underline-offset-[6px]"
      >
        {children}
      </button>
      {/* Odstęp jest częścią dymka, żeby dało się na niego wjechać myszą. */}
      <div className={`absolute bottom-full left-0 pb-2 ${widac ? "" : "invisible"}`}>
        <div id={id} role="tooltip" className="whitespace-nowrap bg-[var(--braz)] px-3 py-1.5 text-sm text-white">
          {dymek}
        </div>
      </div>
    </div>
  )
}
