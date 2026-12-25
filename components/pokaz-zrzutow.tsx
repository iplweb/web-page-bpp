"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Pause, Play } from "lucide-react"
import { cn } from "@/lib/utils"

const CO_ILE = 6000

const ZRZUTY = [
  { nazwa: "Metryki ewaluacyjne", href: "/metryki-ewaluacyjne", src: "/images/ewaluacja/szczegoly-autora.webp", wys: 1668 },
  { nazwa: "Pytania zwykłym językiem", href: "/wyszukiwanie-ai", src: "/images/wyszukiwanie-ai/formularz.webp", wys: 903, niski: true },
  { nazwa: "Odczyt danych z pliku PDF", href: "/odczyt-pdf", src: "/images/odczyt-pdf/zgloszenie-dane.webp", wys: 590, niski: true },
  { nazwa: "Sylwetka naukowca z AI", href: "/bpp-ai", src: "/images/bpp-ai/sylwetka_naukowca_demo.webp", wys: 3738 },
  { nazwa: "Kreator wyglądu", href: "/kreator-wygladu", src: "/images/kreator-wygladu/kreator.webp", wys: 1000, niski: true },
]

/** Zmieniające się zrzuty na stronie głównej. Kliknięcie prowadzi na stronę pokazywanej funkcji. */
export function PokazZrzutow() {
  const [ktory, setKtory] = useState(0)
  // Rusza dopiero po stronie przeglądarki i tylko, gdy użytkownik nie prosi o ograniczenie ruchu.
  const [gra, setGra] = useState(false)
  const [wstrzymany, setWstrzymany] = useState(false)
  /** Dotąd wczytane obrazki; następny dochodzi z wyprzedzeniem, żeby nie pobierać wszystkich naraz. */
  const [wczytane, setWczytane] = useState(1)

  useEffect(() => {
    setGra(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])
  useEffect(() => {
    setWczytane((ile) => Math.max(ile, Math.min(ktory + 2, ZRZUTY.length)))
    if (!gra || wstrzymany) return
    const zegar = setTimeout(() => setKtory((ktory + 1) % ZRZUTY.length), CO_ILE)
    return () => clearTimeout(zegar)
  }, [ktory, gra, wstrzymany])

  return (
    <div
      role="group"
      aria-label="Zrzuty ekranu z BPP"
      className="absolute inset-0"
      onMouseEnter={() => setWstrzymany(true)}
      onMouseLeave={() => setWstrzymany(false)}
      onFocus={() => setWstrzymany(true)}
      onBlur={() => setWstrzymany(false)}
    >
      {ZRZUTY.map(({ nazwa, href, src, wys, niski }, i) =>
        i < wczytane || i === ktory ? (
          <Link
            key={href}
            href={href}
            inert={i !== ktory}
            className={cn(
              "absolute left-0 top-0 block w-[620px] shadow-[-18px_18px_0_#c25e06] transition-[opacity,translate] duration-700 motion-reduce:transition-none",
              // Niższe zrzuty są szersze, żeby sięgały do dołu pasa.
              niski ? "lg:w-[1140px]" : "lg:w-[900px]",
              i === ktory ? "z-[1]" : "translate-x-10 opacity-0",
            )}
          >
            <Image
              src={src}
              alt={`${nazwa}: zobacz, jak to działa`}
              width={1600}
              height={wys}
              sizes={niski ? "1140px" : "900px"}
              priority={i === 0}
              loading={i === 0 ? undefined : "eager"}
              className="w-full max-w-none"
            />
          </Link>
        ) : null,
      )}
      <div className="absolute bottom-0 left-0 z-[2] flex items-stretch bg-foreground text-white">
        <button
          type="button"
          onClick={() => setGra(!gra)}
          aria-label={gra ? "Zatrzymaj zmienianie zrzutów" : "Zmieniaj zrzuty automatycznie"}
          className="grid w-11 cursor-pointer place-items-center hover:bg-white hover:text-foreground"
        >
          {gra ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        {ZRZUTY.map(({ nazwa, href }, i) => (
          <button
            key={href}
            type="button"
            onClick={() => setKtory(i)}
            aria-label={`Pokaż zrzut: ${nazwa}`}
            aria-pressed={i === ktory}
            className="group grid h-11 w-7 cursor-pointer place-items-center"
          >
            <span className="h-2.5 w-2.5 border-2 border-white group-hover:bg-white group-aria-pressed:border-[var(--pomarancz)] group-aria-pressed:bg-[var(--pomarancz)]" />
          </button>
        ))}
        <span className="self-center px-3.5 text-xs leading-tight">
          <strong>{ZRZUTY[ktory].nazwa}</strong>
          <span className="max-sm:block sm:before:content-[',_']">dane fikcyjne</span>
        </span>
      </div>
    </div>
  )
}
