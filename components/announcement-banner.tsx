"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, BarChart3, Bot, FileScan, Globe, MonitorDown, Palette, Sparkles } from "lucide-react"
import type { LucideIcon } from "lucide-react"

/**
 * Pojedynczy, kompaktowy banner nowości nad hero.
 * Rotuje automatycznie co kilka sekund; kropki pod banerem pozwalają
 * wybrać ogłoszenie ręcznie.
 */
const ROTATE_INTERVAL_MS = 7000

interface Announcement {
  icon: LucideIcon
  title: React.ReactNode
  description: string
  href: string
  cta: string
}

// Najnowsze na górze. Nowości prowadzą do odpowiedniej kategorii na stronie
// „Możliwości” (/mozliwosci#…), skąd jest link do podstrony, jeśli ją ma.
const announcements: Announcement[] = [
  {
    icon: Sparkles,
    title: (
      <>
        Wyszukiwanie <span className="text-primary">własnymi słowami (AI)</span>
      </>
    ),
    description: "Napisz pytanie po polsku, a BPP zamieni je na zapytanie i pokaże listę prac, ranking albo tabelę.",
    href: "/wyszukiwanie-ai",
    cta: "Zobacz przykłady",
  },
  {
    icon: FileScan,
    title: (
      <>
        Dane publikacji <span className="text-primary">z pliku PDF</span>
      </>
    ),
    description:
      "Upuść PDF w importerze albo w zgłoszeniu — tytuł, autorzy, DOI i czasopismo uzupełnią się same.",
    href: "/odczyt-pdf",
    cta: "Zobacz, jak działa",
  },
  {
    icon: Palette,
    title: (
      <>
        Kreator <span className="text-primary">wyglądu</span>
      </>
    ),
    description: "Kolory, czcionki, logo i tryb ciemny uczelni, z podglądem na żywo.",
    href: "/mozliwosci#interfejs",
    cta: "Zobacz kreator",
  },
  {
    icon: BarChart3,
    title: (
      <>
        Metryki <span className="text-primary">ewaluacyjne</span>
      </>
    ),
    description: "Punkty i sloty każdego autora w każdej dyscyplinie, optymalizacja wyboru prac, zestawienia dla jednostek.",
    href: "/mozliwosci#raporty",
    cta: "Zobacz metryki",
  },
  {
    icon: Bot,
    title: (
      <>
        BPP w Twoim <span className="text-primary">asystencie AI</span>
      </>
    ),
    description: "Wbudowany serwer MCP podłącza bibliografię do Claude, ChatGPT i innych asystentów.",
    href: "/bpp-ai",
    cta: "Zobacz, jak podłączyć",
  },
  {
    icon: Globe,
    title: (
      <>
        Interoperacyjność z <span className="text-primary">euroCRIS</span>
      </>
    ),
    description: "Eksport w standardzie CERIF-XML wg wytycznych OpenAIRE, projekty i granty.",
    href: "/mozliwosci#integracje",
    cta: "Zobacz szczegóły",
  },
  {
    icon: MonitorDown,
    title: (
      <>
        Gotowy instalator BPP dla <span className="text-primary">Windows</span>
      </>
    ),
    description: "Mały plik BPP-Setup uruchamiany dwuklikiem sam pobierze i skonfiguruje wszystkie komponenty.",
    href: "/zrodla?os=windows",
    cta: "Zobacz instrukcję",
  },
]

export function AnnouncementBanner() {
  const [index, setIndex] = useState(0)
  const paused = useRef(false)

  const next = useCallback(() => setIndex((i) => (i + 1) % announcements.length), [])

  useEffect(() => {
    if (announcements.length < 2) return
    const timer = setInterval(() => {
      if (!paused.current) next()
    }, ROTATE_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [next])

  const current = announcements[index]
  const Icon = current.icon

  return (
    <section className="px-4 pt-6" aria-label="Aktualności systemu BPP">
      <div
        className="container mx-auto max-w-5xl animate-fade-in"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onFocus={() => (paused.current = true)}
        onBlur={() => (paused.current = false)}
      >
        <Link
          href={current.href}
          className="group block overflow-hidden rounded-2xl border-2 border-orange-300/70 bg-gradient-to-r from-orange-400/50 via-orange-300/30 to-transparent px-4 py-3 shadow-sm transition-all hover:border-orange-400/80 hover:shadow-md sm:px-6 sm:py-3.5"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary sm:flex">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-base font-bold sm:text-lg">{current.title}</h2>
              <p className="mt-0.5 text-sm text-muted-foreground text-pretty">
                {current.description}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center self-start rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform group-hover:scale-[1.03] sm:self-center">
              {current.cta}
              <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>

        {/* Kropki — osobny wiersz pod banerem */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <div className="flex items-center gap-2" role="tablist" aria-label="Wybór ogłoszenia">
            {announcements.map((a, i) => (
              <button
                key={a.href}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Ogłoszenie ${i + 1} z ${announcements.length}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 w-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  i === index
                    ? "bg-primary scale-110"
                    : "bg-muted-foreground/40 hover:bg-muted-foreground/70"
                }`}
              />
            ))}
          </div>
          <Link href="/mozliwosci" className="text-xs font-medium text-muted-foreground hover:text-primary hover:underline">
            Wszystkie możliwości systemu →
          </Link>
        </div>
      </div>
    </section>
  )
}
