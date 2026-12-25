"use client"

import { useState } from "react"
import Link from "next/link"
import { Tabs } from "radix-ui"
import { Check, Copy } from "lucide-react"
import { RysunekSerwera } from "@/components/rysunek-serwera"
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
  const plikiPozaZakresem = !Number.isFinite(plikiOdczyt) || plikiOdczyt < 0 || plikiOdczyt > PLIKI_MAX
  const [skopiowano, setSkopiowano] = useState(false)

  const baza = ROZMIARY_BAZY.find((b) => b.id === bazaId) ?? ROZMIARY_BAZY[1]
  const dodatki = OPCJE.filter((o) => wybrane.includes(o.id))
  const ramDodatki = dodatki.reduce((s, o) => s + o.ram, 0)
  const dyskDodatki = dodatki.reduce((s, o) => s + o.dysk, 0)

  const { min: dyskMin, zalecany: dyskZalecany, zajete } = wymaganiaDysku(baza.gb, pliki, dyskDodatki)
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
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div className="space-y-9">
          <fieldset>
            <legend className="mb-3 text-xl font-bold">Funkcje dodatkowe</legend>
            {OPCJE.map((o) => (
              <label
                key={o.id}
                className="flex cursor-pointer items-start gap-4 border-2 border-foreground p-4 has-[:checked]:bg-[var(--pomarancz)]"
              >
                <input
                  type="checkbox"
                  className="mt-1 h-5 w-5 shrink-0 accent-[var(--braz)]"
                  checked={wybrane.includes(o.id)}
                  onChange={(e) =>
                    setWybrane((prev) => (e.target.checked ? [...prev, o.id] : prev.filter((x) => x !== o.id)))
                  }
                />
                <span>
                  <span className="block text-lg font-bold">{o.nazwa}</span>
                  <span className="block">
                    Przeciągasz plik PDF, a BPP sam wpisuje tytuł, autorów i resztę danych. Do tego +{o.ram} GB RAM i +
                    {o.dysk} GB dysku.
                  </span>
                </span>
              </label>
            ))}
            {OPCJE.map(
              (o) =>
                o.href && (
                  <Link key={o.id} href={o.href} className="odsylacz mt-3 inline-block">
                    Zobacz, jak działa
                  </Link>
                ),
            )}
          </fieldset>

          <fieldset>
            <legend className="mb-3 text-xl font-bold">Wielkość bazy danych</legend>
            <div className="border-t border-[var(--input)]">
              {ROZMIARY_BAZY.map((b) => (
                <label
                  key={b.id}
                  className="flex cursor-pointer items-start gap-4 border-b border-[var(--input)] px-4 py-3 has-[:checked]:bg-[var(--pomarancz)]"
                >
                  <input
                    type="radio"
                    name="baza"
                    className="mt-1 h-5 w-5 shrink-0 accent-[var(--braz)]"
                    checked={bazaId === b.id}
                    onChange={() => setBazaId(b.id)}
                  />
                  <span>
                    <span className="block font-bold">{b.nazwa}</span>
                    <span className="block">
                      {b.opis}, ok. {fmt(b.gb)} GB
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="pliki-gb" className="mb-3 block text-xl font-bold">
              Pliki zgłaszanych prac (GB)
            </label>
              <input
                id="pliki-gb"
                type="number"
                min={0}
                max={PLIKI_MAX}
                step={0.5}
                value={plikiTekst}
                onChange={(e) => setPlikiTekst(e.target.value)}
                className="min-h-12 w-28 border border-[var(--input)] bg-white px-3"
                aria-invalid={plikiPozaZakresem}
                aria-describedby="pliki-gb-blad"
              />
            <p id="pliki-gb-blad" role="alert" className="mt-2 font-semibold text-destructive empty:hidden">
              {plikiPozaZakresem ? `Wpisz liczbę od 0 do ${PLIKI_MAX}. Przy większych zbiorach napisz do nas.` : ""}
            </p>
            <p className="mt-3">
              Pliki PDF dołączane przez autorów do zgłoszeń. Na dużej uczelni po kilku latach zgłoszeń to ok. 2 GB
              (średnio ok. 2 MB na plik, czyli ok. 1000 plików).
            </p>
          </div>
        </div>

        <Tabs.Root defaultValue="zalecane" className="lg:sticky lg:top-36">
          <Tabs.List aria-label="Wymagania serwera" className="flex">
            {[
              ["zalecane", "Zalecane"],
              ["minimalne", "Minimalne"],
            ].map(([id, nazwa]) => (
              <Tabs.Trigger
                key={id}
                value={id}
                className="min-h-14 flex-1 px-6 text-xl font-bold underline-offset-4 hover:underline data-[state=active]:bg-secondary data-[state=active]:no-underline data-[state=inactive]:shadow-[inset_0_0_0_2px_var(--brzoskwinia)]"
              >
                {nazwa}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          <Tabs.Content value="zalecane" forceMount className="data-[state=inactive]:hidden">
            <RysunekSerwera
              rdzenie={CPU.zalecane}
              passmark={fmtPkt(CPU.passmarkZalecane)}
              ram={ramZalecane}
              ramDodatki={ramDodatki}
              dysk={dyskZalecany}
              zajete={zajete}
              zapas="z zapasem na kolejne lata (białe pole)"
              plus
            />
            <p className="mt-4">Dla najlepszej wydajności baza danych i aplikacja mogą stać na dwóch osobnych maszynach.</p>
          </Tabs.Content>
          <Tabs.Content value="minimalne" forceMount className="data-[state=inactive]:hidden">
            <RysunekSerwera
              rdzenie={CPU.min}
              passmark={fmtPkt(CPU.passmarkMin)}
              ram={ramMin}
              ramDodatki={ramDodatki}
              dysk={dyskMin}
              zajete={zajete}
              zapas="z miejscem na aktualizacje (białe pole)"
            />
          </Tabs.Content>
        </Tabs.Root>
      </div>

      <p className="text-xs text-muted-foreground">
        Dysk liczymy z zapasem: system z obrazami Dockera, logami i monitoringiem ({DYSK_BAZOWY} GB), baza danych,
        pliki oraz {KOPIE_LOKALNE} nocnych kopii zapasowych bazy i plików trzymanych na serwerze.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" data-event="Wymagania serwera: kopia" onClick={kopiuj} disabled={plikiPozaZakresem}>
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
