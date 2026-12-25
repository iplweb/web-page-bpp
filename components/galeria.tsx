"use client"

import Image from "next/image"
import { Tabs } from "radix-ui"
import { Powieksz } from "@/components/powieksz"
import { useEffect, useRef, useState } from "react"

export type Zrzut = {
  id: string
  nazwa: string
  pytanie: string
  opis: string
  src: string
  width: number
  height: number
  alt: string
  podpis?: string
}

/**
 * Pytania po lewej, jedna odpowiedź po prawej. Zrzut ma najwyżej połowę swojej
 * szerokości w pikselach, więc tekst jest ostry; długie są ucięte, całość w powiększeniu.
 */
export function Galeria({ zrzuty, etykieta }: { zrzuty: Zrzut[]; etykieta: string }) {
  const [wybrany, setWybrany] = useState(zrzuty[0].id)
  const ref = useRef<HTMLDivElement>(null)

  // Adres z „#id” zrzutu (np. z cennika) otwiera od razu ten przykład.
  useEffect(() => {
    const zAdresu = () => {
      const id = window.location.hash.slice(1)
      if (!zrzuty.some((z) => z.id === id)) return
      setWybrany(id)
      ref.current?.scrollIntoView()
    }
    zAdresu()
    window.addEventListener("hashchange", zAdresu)
    return () => window.removeEventListener("hashchange", zAdresu)
  }, [zrzuty])

  return (
    <Tabs.Root ref={ref} orientation="vertical" value={wybrany} onValueChange={setWybrany} className="uklad !gap-y-6">
      <Tabs.List aria-label={etykieta} className="galeria-lista">
        {zrzuty.map((z) => (
          <Tabs.Trigger key={z.id} value={z.id} className="galeria-przycisk">
            {z.nazwa}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      <div className="min-w-0">
        {zrzuty.map((z) => (
          <Tabs.Content key={z.id} value={z.id} forceMount className="data-[state=inactive]:hidden">
            <blockquote className="text-xl font-semibold leading-snug text-pretty">„{z.pytanie}”</blockquote>
            <p className="mt-3 text-pretty">{z.opis}</p>
            <Powieksz
              src={z.src}
              alt={z.alt}
              width={z.width}
              height={z.height}
              className="mt-5 block max-h-[560px] max-w-[800px] overflow-hidden border border-[var(--input)] bg-white"
            >
              <Image
                src={z.src}
                alt={z.alt}
                width={z.width}
                height={z.height}
                sizes="(max-width: 832px) 100vw, 800px"
                quality={90}
                className="h-auto w-full"
              />
            </Powieksz>
            <p className="mt-3 text-sm">
              {z.podpis && <>{z.podpis} </>}
              <a href={z.src} target="_blank" rel="noopener noreferrer" className="odsylacz">
                Otwórz cały obraz w nowej karcie
              </a>
            </p>
          </Tabs.Content>
        ))}
      </div>
    </Tabs.Root>
  )
}
