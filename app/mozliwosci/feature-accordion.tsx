"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { kategorie } from "./content"
import type { Nowosc } from "./content"

const ids = kategorie.map((k) => k.id)

function NowoscBox({ nowosc }: { nowosc: Nowosc }) {
  return (
    <div className="mb-5 bg-secondary px-6 py-5">
      <h4 className="mb-1.5 text-lg font-bold leading-tight">{nowosc.title}</h4>
      <p className="text-pretty">{nowosc.description}</p>
      {nowosc.technologia && (
        <p className="mt-2 text-pretty">
          <span className="font-medium">Technologia: </span>
          {nowosc.technologia}
        </p>
      )}
      {nowosc.uwagi && <p className="mt-2 text-pretty">{nowosc.uwagi}</p>}
      {nowosc.href && (
        <Link
          href={nowosc.href}
          className="odsylacz mt-3 inline-block"
        >
          {nowosc.linkLabel ?? "Więcej"}
        </Link>
      )}
    </div>
  )
}

/**
 * Rozwijana lista możliwości. Kategoria wskazana w adresie (#id) otwiera się
 * sama — także po kliknięciu linku z banera nowości na stronie głównej.
 */
export function FeatureAccordion() {
  const [open, setOpen] = useState<string[]>([])

  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      if (!ids.includes(id)) return
      setOpen((prev) => (prev.includes(id) ? prev : [...prev, id]))
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }))
    }
    // Link z Next.js do #kotwicy na tej samej stronie zmienia adres przez
    // history.pushState, a to nie wywołuje „hashchange” — stąd też kliknięcia.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href*='#']")
      if (link instanceof HTMLAnchorElement && link.pathname === window.location.pathname) {
        setTimeout(openFromHash, 0)
      }
    }
    openFromHash()
    window.addEventListener("hashchange", openFromHash)
    document.addEventListener("click", onClick)
    return () => {
      window.removeEventListener("hashchange", openFromHash)
      document.removeEventListener("click", onClick)
    }
  }, [])

  const allOpen = open.length === ids.length

  return (
    <div>
      <div className="mb-5 flex justify-end">
        <Button
          type="button"
          size="lg"
          variant="outline"
          onClick={() => setOpen(allOpen ? [] : ids)}
        >
          {allOpen ? "Zwiń wszystkie" : "Rozwiń wszystkie"}
        </Button>
      </div>
      <Accordion type="multiple" value={open} onValueChange={setOpen} className="border-y">
        {kategorie.map((kategoria) => (
          <AccordionItem key={kategoria.id} value={kategoria.id} id={kategoria.id} className="scroll-mt-6">
            <AccordionTrigger className="group/kat items-baseline py-6 text-base font-normal hover:no-underline">
              <span className="uklad flex-1 !gap-y-1.5">
                <span className="text-[1.5625rem] font-bold leading-tight decoration-[var(--pomarancz)] decoration-[3px] underline-offset-[6px] [font-stretch:88%] group-hover/kat:underline">
                  {kategoria.title}
                </span>
                <span>{kategoria.description}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-9 text-base">
              <div className="uklad">
              <div className="lg:col-start-2 lg:pr-20">
              {kategoria.nowosci?.map((n) => <NowoscBox key={n.title} nowosc={n} />)}
              <ul className="kwadraty">
                {kategoria.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              {kategoria.link && (
                <Link
                  href={kategoria.link.href}
                  className="odsylacz mt-4 inline-block"
                >
                  {kategoria.link.label}
                </Link>
              )}
              </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
