"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { SEKCJE } from "@/lib/sekcje"

/**
 * Pasek zakładek z sekcjami strony, przyklejony pod menu (od 768 px; na telefonie
 * te same sekcje są w menu). Wstawiać zaraz za pomarańczowym pasem `.pas`,
 * w elemencie obejmującym całą treść; `wMain`: gdy tym elementem jest <main>.
 */
export function Zakladki({ wMain = false }: { wMain?: boolean }) {
  const sekcje = SEKCJE[usePathname()]
  const [aktywna, setAktywna] = useState<string | null>(null)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (!sekcje) return
    let frame = 0
    const update = () => {
      frame = 0
      const elements = sekcje.map(([id]) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const passed = elements.filter((el) => el.getBoundingClientRect().top <= 160)
      const current = bottom ? elements.at(-1) : passed.at(-1)
      setAktywna(current?.id ?? null)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [sekcje])

  // Przy wąskim oknie pasek przewija się w bok: aktywna zakładka ma być widoczna.
  useEffect(() => {
    const list = listRef.current
    const link = list?.querySelector<HTMLElement>("[aria-current]")
    if (list && link) list.scrollTo({ left: link.offsetLeft - 40 })
  }, [aktywna])

  if (!sekcje) return null
  return (
    <nav aria-label="Na tej stronie" className={wMain ? "zakladki kreska !mb-0" : "zakladki kreska"}>
      <div className={wMain ? "container" : undefined}>
      <ul ref={listRef}>
        {sekcje.map(([id, nazwa]) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={aktywna === id ? "true" : undefined}>
              {nazwa}
            </a>
          </li>
        ))}
      </ul>
      </div>
    </nav>
  )
}
