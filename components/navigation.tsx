"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { SEKCJE } from "@/lib/sekcje"
import { cn } from "@/lib/utils"

type NavItem = {
  name: string
  href: string
  description: string
}

type NavGroup = { name: string; items: NavItem[] }

const navigation: NavGroup[] = [
  {
    name: "O systemie",
    items: [
      { name: "Strona główna", href: "/", description: "BPP w skrócie i najnowsze zmiany" },
      { name: "Opis systemu", href: "/o-systemie", description: "Czym jest BPP i dla kogo powstał" },
      {
        name: "Przykłady wdrożeń",
        href: "/wdrozenia",
        description: "Kto korzysta: uczelnie i instytuty korzystające z systemu",
      },
      { name: "Wymagania systemowe", href: "/wymagania", description: "Serwer, system operacyjny, przeglądarka" },
      { name: "Bezpieczeństwo i RODO", href: "/bezpieczenstwo", description: "Gdzie są dane, kopie, logowanie i 2FA, dane osobowe" },
    ],
  },
  {
    name: "Możliwości",
    items: [
      {
        name: "Przegląd możliwości",
        href: "/mozliwosci",
        description: "Wszystkie funkcje systemu w jednym miejscu",
      },
      {
        name: "Import z pliku PDF",
        href: "/odczyt-pdf",
        description: "Tytuł, autorzy i DOI prosto z pliku pracy",
      },
      {
        name: "Metryki ewaluacyjne",
        href: "/metryki-ewaluacyjne",
        description: "Punkty, sloty i optymalizacja ewaluacji",
      },
      {
        name: "Kreator wyglądu",
        href: "/kreator-wygladu",
        description: "Kolory, czcionki i logo uczelni · WCAG 2.2 AA",
      },
      { name: "BPP-CRIS", href: "/bpp-cris", description: "System informacji o nauce" },
      {
        name: "Wyszukiwanie AI",
        href: "/wyszukiwanie-ai",
        description: "Pytanie własnymi słowami, w samym BPP",
      },
      {
        name: "Rozmowa z bazą (AI)",
        href: "/rozmowa-z-baza",
        description: "Czat, który dopytuje i zawęża wyniki",
      },
      {
        name: "Asystent AI (serwer MCP)",
        href: "/bpp-ai",
        description: "Podłącz BPP do Claude, ChatGPT i innych",
      },
    ],
  },
  {
    name: "Wsparcie",
    items: [
      { name: "Kontakt", href: "/kontakt", description: "Napisz do nas w sprawie wdrożenia" },
      { name: "Wsparcie techniczne", href: "/wsparcie", description: "Pomoc, utrzymanie i rozwój instalacji" },
      {
        name: "Baza wiedzy",
        href: "https://support.iplweb.pl/support/solutions",
        description: "Artykuły z odpowiedziami, otwarte dla każdego",
      },
      { name: "Często zadawane pytania", href: "/pytania", description: "Koszty, wdrożenie, dane, utrzymanie" },
      {
        name: "Wsparcie społeczności",
        href: "https://github.com/iplweb/bpp/discussions",
        description: "Pytania i pomysły na GitHub Discussions",
      },
    ],
  },
  {
    name: "Pobierz",
    items: [
      { name: "Pobierz BPP", href: "/zrodla", description: "Instalacja: Windows, Linux, macOS, VirtualBox" },
      { name: "Dane z PBN i POL-on", href: "/dane-z-pbn", description: "Publikacje z PBN, pracownicy i dyscypliny z POL-on" },
      { name: "Zasoby dla deweloperów", href: "/deweloperzy", description: "Kod źródłowy, biblioteki i dokumentacja" },
    ],
  },
  {
    name: "Wdrożenie",
    items: [
      { name: "Serwis demo", href: "/demo", description: "Zamów demo albo postaw je sam z gotowej maszyny" },
      { name: "Cennik", href: "/cennik", description: "Jaki masz budżet na BPP?" },
      { name: "Przetargi i wnioski", href: "/przetargi", description: "Wzór opisu zamówienia, kryteria, fragmenty do wniosków" },
      { name: "Harmonogram wdrożenia", href: "/harmonogram", description: "Wdrożenie krok po kroku, migracja danych" },
      { name: "Kwestionariusz", href: "/kwestionariusz", description: "Kilka pytań przed wyceną wdrożenia" },
    ],
  },
]

// Links to other sites open in a new tab.
const externalProps = (href: string) =>
  href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {}

const CLOSE_DELAY_MS = 300

// Zakładka z logo wysuwa się tylko przy pierwszym wejściu, nie przy każdej zmianie strony.
let tabShown = false

function GroupLinks({ items, pathname, onNavigate }: { items: NavItem[]; pathname: string; onNavigate: () => void }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            {...externalProps(item.href)}
            onClick={onNavigate}
            aria-current={pathname === item.href ? "page" : undefined}
            className="block px-5 py-2.5 hover:bg-secondary aria-[current=page]:border-l-[6px] aria-[current=page]:border-[var(--pomarancz)] aria-[current=page]:pl-3.5"
          >
            <span className="block font-bold leading-tight">{item.name}</span>
            <span className="mt-0.5 block text-xs leading-snug">{item.description}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function Navigation() {
  const pathname = usePathname()
  const [open, setOpen] = useState<string | null>(null)
  // Menu otwarte najechaniem zamyka się po zjechaniu, a przypięte kliknięciem zostaje.
  const [pinned, setPinned] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  // Po przewinięciu logo chowa się do wysokości paska.
  const [scrolled, setScrolled] = useState(false)
  // Telefon: pasek znika przy czytaniu w dół, wraca przy ruchu w górę.
  const [hidden, setHidden] = useState(false)
  const [animateTab] = useState(!tabShown)
  const headerRef = useRef<HTMLElement>(null)
  const desktopRef = useRef<HTMLElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)

  const close = () => {
    window.clearTimeout(closeTimer.current)
    setOpen(null)
    setPinned(false)
    setMobileOpen(false)
  }

  useEffect(() => {
    tabShown = true
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      // Fokus z zamykanego menu wraca na przycisk, który je otworzył.
      const panel = document.activeElement?.closest("[id^='menu-']")
      if (panel) document.querySelector<HTMLElement>(`[aria-controls="${panel.id}"]`)?.focus()
      close()
    }
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && desktopRef.current && !desktopRef.current.contains(event.target)) {
        setOpen(null)
        setPinned(false)
      }
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMobileOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    document.addEventListener("pointerdown", onPointerDown)
    return () => {
      window.clearTimeout(closeTimer.current)
      document.removeEventListener("keydown", onKeyDown)
      document.removeEventListener("pointerdown", onPointerDown)
    }
  }, [])

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      if (Math.abs(y - last) < 8) return
      setHidden(y > last && y > 160)
      last = y
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const sekcje = SEKCJE[pathname]

  return (
    <header
      ref={headerRef}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close()
      }}
      className={cn(
        "kreska sticky top-0 z-50 bg-[var(--pomarancz)] transition-transform duration-200 focus-within:translate-y-0 motion-reduce:transition-none",
        hidden && !mobileOpen && "max-md:-translate-y-full",
      )}
    >
      <div className="container">
        <div className="relative flex h-16 items-center justify-end">
          <Link
            href="/"
            className={cn(
              "absolute left-0 top-0 z-10 overflow-hidden bg-white transition-[height] duration-200 motion-reduce:transition-none",
              scrolled || mobileOpen
                ? "h-16 w-[72px] px-3 pt-[11px] [&_img]:[clip-path:inset(0_0_42%_0)]"
                : "h-[136px] w-[98px] p-3 md:h-[207px] md:w-[152px] md:p-5",
              animateTab && "zakladka-wjazd",
            )}
          >
            <Image
              src="/images/logo-bpp-pion.png"
              alt="Bibliografia Publikacji Pracowników"
              width={400}
              height={603}
              priority
              sizes="112px"
              className="h-auto w-full"
            />
          </Link>

          <nav aria-label="Menu główne" ref={desktopRef} className="hidden gap-1 md:flex lg:gap-3">
            {navigation.map((group, index) => {
              const isOpen = open === group.name
              const isActive = group.items.some((item) => item.href === pathname)
              return (
                <div
                  key={group.name}
                  className="relative"
                  onBlur={(event) => {
                    if (!event.relatedTarget || event.currentTarget.contains(event.relatedTarget)) return
                    setOpen((current) => (current === group.name ? null : current))
                    setPinned(false)
                  }}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "mouse") return
                    window.clearTimeout(closeTimer.current)
                    if (!pinned) setOpen(group.name)
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType !== "mouse" || pinned) return
                    closeTimer.current = window.setTimeout(() => setOpen(null), CLOSE_DELAY_MS)
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`menu-${index}`}
                    onClick={() => {
                      window.clearTimeout(closeTimer.current)
                      const unpin = pinned && isOpen
                      setOpen(unpin ? null : group.name)
                      setPinned(!unpin)
                    }}
                    className={cn(
                      "px-2.5 py-3 font-semibold decoration-[3px] underline-offset-[7px] hover:underline",
                      (isOpen || isActive) && "underline",
                    )}
                  >
                    {group.name}
                  </button>
                  <div
                    id={`menu-${index}`}
                    hidden={!isOpen}
                    className={cn(
                      "absolute top-full z-20 max-h-[calc(100dvh-64px)] w-[340px] overflow-y-auto overscroll-contain bg-white py-3 shadow-[0_14px_34px_#2a120440]",
                      index < 2 ? "left-0" : "right-0",
                    )}
                  >
                    <GroupLinks items={group.items} pathname={pathname} onNavigate={close} />
                  </div>
                </div>
              )
            })}
          </nav>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="menu-telefon"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="px-2 py-3 font-semibold underline-offset-[7px] aria-expanded:underline aria-expanded:decoration-[3px] md:hidden"
          >
            {mobileOpen ? "Zamknij menu" : "Menu"}
          </button>
        </div>

        <nav
          id="menu-telefon"
          aria-label="Menu główne"
          hidden={!mobileOpen}
          className="absolute inset-x-0 top-16 z-20 max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain bg-[var(--pomarancz)] px-4 pb-6 pt-3 md:hidden"
        >
          <div className="bg-white py-4">
            {sekcje && (
              <div className="mb-5 border-b border-border pb-4">
                <p className="px-5 pb-1 text-sm font-semibold text-primary">Na tej stronie</p>
                <ul>
                  {sekcje.map(([id, nazwa]) => (
                    <li key={id}>
                      <a href={`#${id}`} onClick={close} className="block px-5 py-2.5 font-bold leading-tight">
                        {nazwa}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {navigation.map((group) => (
              <div key={group.name} className="mt-5 first:mt-0">
                <p className="px-5 pb-1 text-sm font-semibold text-primary">{group.name}</p>
                <GroupLinks items={group.items} pathname={pathname} onNavigate={close} />
              </div>
            ))}
          </div>
        </nav>
      </div>
    </header>
  )
}
