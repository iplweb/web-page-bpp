"use client"

import { useState } from "react"
import Link from "next/link"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  BAZA_DOMYSLNA,
  DYSK_BAZOWY,
  KOPIE_LOKALNE,
  OPCJE,
  PLIKI_DOMYSLNIE,
  RAM,
  ROZMIARY_BAZY,
  wymaganiaDysku,
  CPU,
  fmtPkt,
} from "@/lib/wymagania"

const fmt = (gb: number) => gb.toLocaleString("pl-PL", { maximumFractionDigits: 1 })

const PLIKI_MAX = 500

/** Wymagania serwera przeliczane z wielkości bazy, plików zgłoszeń i funkcji dodatkowych. */
export function WymaganiaSerwera({ zaznaczone = [] }: { zaznaczone?: string[] }) {
  const [wybrane, setWybrane] = useState<string[]>(zaznaczone)
  const [bazaId, setBazaId] = useState(BAZA_DOMYSLNA)
  // Pole trzyma tekst, żeby dało się je wyczyścić i wpisać nową wartość; liczymy z odczytanej liczby.
  const [plikiTekst, setPlikiTekst] = useState(String(PLIKI_DOMYSLNIE))
  const plikiOdczyt = Number(plikiTekst.replace(",", "."))
  const pliki = Number.isFinite(plikiOdczyt) ? Math.min(PLIKI_MAX, Math.max(0, plikiOdczyt)) : 0
  const [skopiowano, setSkopiowano] = useState(false)

  const baza = ROZMIARY_BAZY.find((b) => b.id === bazaId) ?? ROZMIARY_BAZY[1]
  const dodatki = OPCJE.filter((o) => wybrane.includes(o.id))
  const ramDodatki = dodatki.reduce((s, o) => s + o.ram, 0)
  const dyskDodatki = dodatki.reduce((s, o) => s + o.dysk, 0)

  const { min: dyskMin, zalecany: dyskZalecany } = wymaganiaDysku(baza.gb, pliki, dyskDodatki)
  const ramMin = RAM.min + ramDodatki
  const ramZalecane = RAM.zalecane + ramDodatki

  const tekst = [
    "Wymagania serwera dla systemu BPP (Bibliografia Publikacji Pracowników)",
    "",
    "System operacyjny: Ubuntu GNU/Linux 64-bit (zalecany); BPP działa w kontenerach Docker, więc także na innych systemach z Dockerem (Windows: wdrożenie i utrzymanie droższe)",
    `Procesor: minimum ${CPU.min} rdzenie (vCPU) i ${fmtPkt(CPU.passmarkMin)} pkt w teście PassMark CPU Mark, zalecane ${CPU.zalecane} rdzeni i ${fmtPkt(CPU.passmarkZalecane)} pkt`,
    `Pamięć RAM: minimum ${ramMin} GB, zalecane ${ramZalecane} GB lub więcej`,
    `Dysk: minimum ${dyskMin} GB, zalecane ${dyskZalecany} GB`,
    "",
    "Założenia:",
    `- baza danych: ${baza.nazwa.toLowerCase()} (${baza.opis}), ok. ${fmt(baza.gb)} GB`,
    `- pliki zgłaszanych prac: ${fmt(pliki)} GB`,
    `- ${KOPIE_LOKALNE} nocnych kopii zapasowych bazy i plików na serwerze`,
    ...(dodatki.length
      ? [`- funkcje dodatkowe: ${dodatki.map((o) => o.nazwa).join(", ")}`]
      : ["- bez funkcji dodatkowych"]),
    "",
    "Źródło: https://bpp.iplweb.pl/wymagania",
  ].join("\n")

  const kopiuj = async () => {
    await navigator.clipboard.writeText(tekst)
    setSkopiowano(true)
    setTimeout(() => setSkopiowano(false), 2000)
  }

  return (
    <div className="space-y-6" data-event-used="Wymagania serwera: użyty">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-md bg-muted/40 p-4">
          <h4 className="mb-2 text-sm font-semibold">Minimalne</h4>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li><span aria-hidden="true">• </span>procesor: {CPU.min} rdzenie (vCPU), PassMark CPU Mark ≥ {fmtPkt(CPU.passmarkMin)} pkt</li>
            <li><span aria-hidden="true">• </span>{ramMin} GB RAM</li>
            <li><span aria-hidden="true">• </span>{dyskMin} GB przestrzeni dyskowej</li>
          </ul>
        </div>
        <div className="rounded-md bg-muted/40 p-4">
          <h4 className="mb-2 text-sm font-semibold">Zalecane</h4>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li><span aria-hidden="true">• </span>procesor: {CPU.zalecane} rdzeni (vCPU), PassMark CPU Mark ≥ {fmtPkt(CPU.passmarkZalecane)} pkt</li>
            <li><span aria-hidden="true">• </span>{ramZalecane} GB RAM lub więcej</li>
            <li><span aria-hidden="true">• </span>{dyskZalecany} GB przestrzeni dyskowej (zapas na kolejne lata)</li>
            <li><span aria-hidden="true">• </span>dla najlepszej wydajności baza danych i aplikacja mogą stać na dwóch osobnych maszynach</li>
          </ul>
        </div>
      </div>

      <fieldset className="rounded-md border p-4">
        <legend className="px-1 text-sm font-semibold">Wielkość bazy danych</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {ROZMIARY_BAZY.map((b) => (
            <label key={b.id} className="flex cursor-pointer items-start gap-2 text-sm">
              <input
                type="radio"
                name="baza"
                className="mt-1 accent-[var(--primary)]"
                checked={bazaId === b.id}
                onChange={() => setBazaId(b.id)}
              />
              <span>
                <span className="font-medium">{b.nazwa}</span>
                <span className="block text-muted-foreground">
                  {b.opis}, ok. {fmt(b.gb)} GB
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="rounded-md border p-4">
        <legend className="px-1 text-sm font-semibold">Pliki zgłaszanych prac</legend>
        <label className="flex flex-wrap items-center gap-3 text-sm">
          <input
            type="number"
            min={0}
            max={PLIKI_MAX}
            step={0.5}
            value={plikiTekst}
            onChange={(e) => setPlikiTekst(e.target.value)}
            aria-label="Pliki zgłaszanych prac (GB)"
            className="w-24 rounded-md border bg-background px-2 py-1"
          />
          <span>GB</span>
        </label>
        <p className="mt-2 text-sm text-muted-foreground">
          Pliki PDF dołączane przez autorów do zgłoszeń. Na dużej uczelni po kilku latach zgłoszeń to ok. 2 GB
          (średnio ok. 2 MB na plik, czyli ok. 1000 plików).
        </p>
      </fieldset>

      <fieldset className="rounded-md border p-4">
        <legend className="px-1 text-sm font-semibold">Funkcje dodatkowe</legend>
        {OPCJE.map((o) => (
          <label key={o.id} className="flex cursor-pointer items-start gap-2 text-sm">
            <input
              type="checkbox"
              className="mt-1 accent-[var(--primary)]"
              checked={wybrane.includes(o.id)}
              onChange={(e) =>
                setWybrane((prev) => (e.target.checked ? [...prev, o.id] : prev.filter((x) => x !== o.id)))
              }
            />
            <span>
              {o.href ? (
                <Link href={o.href} className="font-medium text-primary hover:underline">
                  {o.nazwa}
                </Link>
              ) : (
                <span className="font-medium">{o.nazwa}</span>
              )}{" "}
              <span className="text-muted-foreground">
                — {o.opis}: +{o.ram} GB RAM, +{o.dysk} GB dysku
              </span>
            </span>
          </label>
        ))}
      </fieldset>

      <p className="text-xs text-muted-foreground">
        Dysk liczymy z zapasem: system z obrazami Dockera, logami i monitoringiem ({DYSK_BAZOWY} GB), baza danych,
        pliki oraz {KOPIE_LOKALNE} nocnych kopii zapasowych bazy i plików trzymanych na serwerze.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" data-event="Wymagania serwera: kopia" onClick={kopiuj}>
          {skopiowano ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
          {skopiowano ? "Skopiowano" : "Kopiuj wymagania"}
        </Button>
        <span className="text-sm text-muted-foreground">
          Gotowy tekst do zapotrzebowania dla działu IT lub do opisu zamówienia.
        </span>
      </div>
    </div>
  )
}
