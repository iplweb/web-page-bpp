"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { kategorie } from "./content"
import type { Nowosc } from "./content"

const ids = kategorie.map((k) => k.id)

// Etykieta „nowość” tylko przy naprawdę nowych funkcjach.
const NOWE = new Set(["import-pdf", "sztuczna-inteligencja"])

function NowoscBox({ nowosc }: { nowosc: Nowosc }) {
  return (
    <div className="mb-4 rounded-lg border border-primary/30 bg-primary/5 p-4">
      <div className="mb-1 flex flex-wrap items-center gap-2">
        <h4 className="font-semibold">{nowosc.title}</h4>
        <Badge variant="secondary">nowość</Badge>
      </div>
      <p className="text-sm text-muted-foreground text-pretty">{nowosc.description}</p>
      {nowosc.technologia && (
        <p className="mt-2 text-sm text-pretty">
          <span className="font-medium">Technologia: </span>
          <span className="text-muted-foreground">{nowosc.technologia}</span>
        </p>
      )}
      {nowosc.uwagi && <p className="mt-2 text-sm text-muted-foreground text-pretty">{nowosc.uwagi}</p>}
      {nowosc.href && (
        <Link
          href={nowosc.href}
          className="group mt-3 inline-flex items-center text-sm font-medium text-primary hover:underline"
        >
          {nowosc.linkLabel ?? "Więcej"}
          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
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
      <div className="mb-3 flex justify-end">
        <button
          type="button"
          onClick={() => setOpen(allOpen ? [] : ids)}
          className="text-sm font-medium text-primary hover:underline"
        >
          {allOpen ? "Zwiń wszystkie" : "Rozwiń wszystkie"}
        </button>
      </div>
      <Accordion type="multiple" value={open} onValueChange={setOpen} className="rounded-lg border bg-card">
        {kategorie.map((kategoria) => (
          <AccordionItem key={kategoria.id} value={kategoria.id} id={kategoria.id} className="group/item scroll-mt-24 border-l-[3px] border-l-transparent px-4 transition-colors hover:border-l-primary hover:bg-primary/[0.03] sm:px-6">
            <AccordionTrigger className="hover:no-underline [&_.kat-tytul]:transition-colors hover:[&_.kat-tytul]:text-primary">
              <span className="flex items-start gap-4">
                <kategoria.icon className="mt-0.5 h-8 w-8 shrink-0 text-primary" aria-hidden />
                <span>
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="kat-tytul text-lg font-semibold">{kategoria.title}</span>
                    {NOWE.has(kategoria.id) && <Badge variant="secondary">nowość</Badge>}
                  </span>
                  <span className="mt-0.5 block text-sm font-normal text-muted-foreground">
                    {kategoria.description}
                  </span>
                </span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="pl-0 sm:pl-12">
              {kategoria.nowosci?.map((n) => <NowoscBox key={n.title} nowosc={n} />)}
              <ul className="space-y-2">
                {kategoria.details.map((detail) => (
                  <li key={detail} className="flex items-start text-sm text-muted-foreground">
                    <span className="mr-2 text-primary">•</span>
                    {detail}
                  </li>
                ))}
              </ul>
              {kategoria.link && (
                <Link
                  href={kategoria.link.href}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  {kategoria.link.label}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
