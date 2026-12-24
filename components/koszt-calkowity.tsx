"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"

// Total cost over several years. Amounts are the yearly ranges from the pricing
// slider on this page (app/cennik/page.tsx, TIERS and UNKNOWN) — change them there and here.
// The server is the buyer's own figure: no amount of ours goes into it.

type Wariant = { id: string; nazwa: string; od: number; do: number; opis: string }

const OPIEKA =
  "instalacja, wdrożenie, konwersja danych z dotychczasowego systemu, opieka nad BPP i serwerem, kopie zapasowe, aktualizacje"
const EWALUACJA = `${OPIEKA}, wsparcie w ewaluacji, raportach i rozliczeniach z PBN, szkolenia dla bibliotekarzy`
const AI = `${EWALUACJA}, podłączenie asystenta AI do bibliografii`

export const WARIANTY: Wariant[] = [
  {
    id: "0",
    nazwa: "Sam system, bez opieki",
    od: 0,
    do: 0,
    opis: "instalację, aktualizacje i kopie zapasowe zapewnia własny dział IT",
  },
  {
    id: "25",
    nazwa: "Opieka",
    od: 25_000,
    do: 30_000,
    opis: OPIEKA,
  },
  {
    id: "30",
    nazwa: "Opieka ze wsparciem w ewaluacji i PBN",
    od: 30_000,
    do: 40_000,
    opis: EWALUACJA,
  },
  {
    id: "40",
    nazwa: "Premium AI",
    od: 40_000,
    do: 50_000,
    opis: AI,
  },
  {
    id: "50",
    nazwa: "Premium AI i opieka nad istniejącym DSpace",
    od: 50_000,
    do: 70_000,
    opis: `${AI}, stała opieka nad działającym repozytorium DSpace`,
  },
  {
    id: "70",
    nazwa: "Premium AI i nowe repozytorium DSpace",
    od: 70_000,
    do: 90_000,
    opis: `${AI}, uruchomienie repozytorium DSpace i opieka nad nim`,
  },
  {
    id: "nie-wiem",
    nazwa: "Nie wiem jeszcze",
    od: 30_000,
    do: 50_000,
    opis: "przedział do planu, zakres ustalimy później",
  },
]

const RABATY = [
  { id: "0", nazwa: "bez rabatu", procent: 0 },
  { id: "5", nazwa: "5% — umowa na co najmniej dwa lata, bez płatności z góry", procent: 5 },
  { id: "10", nazwa: "10% — płatność za rok z góry", procent: 10 },
]

const OKRESY_SERWERA = [
  { id: "rok", nazwa: "rocznie" },
  { id: "miesiac", nazwa: "miesięcznie" },
  { id: "raz", nazwa: "jednorazowo" },
]

const LATA = [3, 4, 5]

const zl = (n: number) => `${Math.round(n).toLocaleString("pl-PL")} zł`
const przedzial = (a: number, b: number) =>
  a === b ? zl(a) : `${Math.round(a).toLocaleString("pl-PL")}–${zl(b)}`

const fieldClass = "mt-1.5 w-full rounded-md border bg-background px-3 py-2 text-sm"

/** Kalkulator kosztu całkowitego na 3–5 lat z tekstem do budżetu wniosku lub planu zamówień. */
export function KosztCalkowity() {
  const [lata, setLata] = useState(3)
  // Ten sam wariant co startowa pozycja suwaka w cenniku (45 000 zł).
  const [wariantId, setWariantId] = useState("40")
  const [rabatId, setRabatId] = useState("0")
  const [serwer, setSerwer] = useState("")
  const [okresSerwera, setOkresSerwera] = useState("rok")
  const [status, setStatus] = useState("")

  const wariant = WARIANTY.find((w) => w.id === wariantId) ?? WARIANTY[1]
  const rabat = wariant.od > 0 ? (RABATY.find((r) => r.id === rabatId) ?? RABATY[0]) : RABATY[0]
  const mnoznik = 1 - rabat.procent / 100
  const opiekaOd = wariant.od * lata * mnoznik
  const opiekaDo = wariant.do * lata * mnoznik

  // Polski zapis kwot: „1.500”, „1 500 zł”, „1500,50”. Kropka z trzema cyframi po niej to separator tysięcy.
  const oczyszczone = serwer
    .replace(/zł|pln/gi, "")
    .replace(/[\s\u00a0]/g, "")
    .replace(/\.(?=\d{3}(\D|$))/g, "")
    .replace(",", ".")
  const odczytana = Number(oczyszczone)
  const kwotaBledna = serwer.trim() !== "" && (!Number.isFinite(odczytana) || odczytana < 0)
  const kwotaSerwera = kwotaBledna ? 0 : odczytana || 0
  const serwerRazem =
    okresSerwera === "raz" ? kwotaSerwera : okresSerwera === "miesiac" ? kwotaSerwera * 12 * lata : kwotaSerwera * lata
  const okresNazwa = OKRESY_SERWERA.find((o) => o.id === okresSerwera)?.nazwa ?? ""

  const latSlownie = `${lata} ${lata === 5 ? "lat" : "lata"}`
  const dzis = new Date().toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" })

  const tekst = [
    `Szacunkowy koszt całkowity systemu BPP (Bibliografia Publikacji Pracowników) na ${latSlownie}`,
    "",
    "Oprogramowanie: 0 zł (licencja MIT, bez opłat licencyjnych).",
    wariant.od === 0
      ? `Wariant: ${wariant.nazwa.toLowerCase()}: 0 zł; ${wariant.opis}.`
      : `Wariant: ${wariant.nazwa} (${wariant.opis}): ${przedzial(wariant.od, wariant.do)} netto rocznie × ${latSlownie}` +
        (rabat.procent
          ? ` = ${przedzial(wariant.od * lata, wariant.do * lata)} netto; zastosowano rabat ${rabat.procent}% (${rabat.nazwa.split(" — ")[1] ?? ""}): po rabacie ${przedzial(opiekaOd, opiekaDo)} netto.`
          : ` = ${przedzial(opiekaOd, opiekaDo)} netto.`) +
        " Ta sama kwota w każdym roku; instalacja i wdrożenie w cenie pierwszego roku.",
    kwotaSerwera
      ? `Serwer lub hosting: ${zl(kwotaSerwera)} netto ${okresNazwa}` +
        (okresSerwera === "raz" ? "" : `, razem ${zl(serwerRazem)} netto`) +
        " (koszt własny instytucji, poza wyceną wykonawcy)."
      : "Serwer lub hosting: [kwota] (koszt własny instytucji, poza wyceną wykonawcy).",
    "",
    `Razem: ${przedzial(opiekaOd + serwerRazem, opiekaDo + serwerRazem)} netto + VAT wg obowiązującej stawki` +
      (kwotaSerwera ? "." : ", bez serwera lub hostingu."),
    "",
    `Kwoty orientacyjne, wyliczone ${dzis}. Wyliczenie ma charakter informacyjny i nie stanowi oferty w rozumieniu art. 66 § 1 Kodeksu cywilnego.`,
    "Źródło: https://bpp.iplweb.pl/cennik#koszt-calkowity",
  ].join("\n")

  const kopiuj = async () => {
    try {
      await navigator.clipboard.writeText(tekst)
      setStatus("Skopiowano.")
    } catch (error) {
      console.error("Clipboard write failed:", error)
      setStatus("Nie udało się skopiować, zaznacz tekst ręcznie.")
    }
  }

  return (
    <div className="space-y-6" data-event-used="Koszt całkowity: użyty">
      <div className="grid gap-4 sm:grid-cols-2">
        <fieldset>
          <legend className="text-sm font-medium">Okres</legend>
          <div className="mt-1.5 flex gap-2">
            {LATA.map((n) => (
              <Button
                key={n}
                type="button"
                size="sm"
                variant={lata === n ? "default" : "outline"}
                aria-pressed={lata === n}
                onClick={() => setLata(n)}
              >
                {n} {n === 5 ? "lat" : "lata"}
              </Button>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="tco-wariant" className="text-sm font-medium">
            Wariant (kwota roczna z cennika)
          </label>
          <select
            id="tco-wariant"
            value={wariantId}
            onChange={(e) => setWariantId(e.target.value)}
            className={fieldClass}
          >
            {WARIANTY.map((w) => (
              <option key={w.id} value={w.id}>
                {w.nazwa}: {przedzial(w.od, w.do)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="tco-rabat" className="text-sm font-medium">
            Rabat
          </label>
          <select
            id="tco-rabat"
            value={rabat.id}
            disabled={wariant.od === 0}
            onChange={(e) => setRabatId(e.target.value)}
            className={fieldClass}
          >
            {RABATY.map((r) => (
              <option key={r.id} value={r.id}>
                {r.nazwa}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="tco-serwer" className="text-sm font-medium">
            Serwer lub hosting (Wasz koszt, zł netto)
          </label>
          <div className="flex gap-2">
            <input
              id="tco-serwer"
              type="text"
              inputMode="decimal"
              placeholder="kwota"
              value={serwer}
              onChange={(e) => setSerwer(e.target.value)}
              aria-invalid={kwotaBledna}
              className={fieldClass}
            />
            <select
              aria-label="Jak często płacicie za serwer"
              value={okresSerwera}
              onChange={(e) => setOkresSerwera(e.target.value)}
              className={`${fieldClass} w-40`}
            >
              {OKRESY_SERWERA.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.nazwa}
                </option>
              ))}
            </select>
          </div>
          {kwotaBledna && (
            <p role="alert" className="mt-1 text-xs text-destructive">
              Nie rozumiem tej kwoty — wpisz liczbę, np. 1500 albo 1 500.
            </p>
          )}
        </div>
      </div>

      <p className="text-sm text-muted-foreground">{wariant.opis[0].toUpperCase() + wariant.opis.slice(1)}.</p>

      <dl className="grid gap-3 rounded-lg border bg-muted/40 p-4 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-muted-foreground">Wdrożenie i opieka, {latSlownie}</dt>
          <dd className="mt-1 text-lg font-semibold tabular-nums">{przedzial(opiekaOd, opiekaDo)}</dd>
          {rabat.procent > 0 && (
            <dd className="mt-1 text-xs font-medium text-primary">
              Zastosowano rabat {rabat.procent}% (przed rabatem: {przedzial(wariant.od * lata, wariant.do * lata)})
            </dd>
          )}
        </div>
        <div>
          <dt className="text-muted-foreground">Serwer lub hosting</dt>
          <dd className="mt-1 text-lg font-semibold tabular-nums">{kwotaSerwera ? zl(serwerRazem) : "nie podano"}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Razem netto</dt>
          <dd className="mt-1 text-lg font-semibold tabular-nums text-primary">
            {przedzial(opiekaOd + serwerRazem, opiekaDo + serwerRazem)}
          </dd>
        </div>
      </dl>

      <p className="text-xs text-muted-foreground">
        Kwoty roczne jak na suwaku wyżej, w każdym roku tak samo; instalacja, wdrożenie i konwersja danych są w cenie
        pierwszego roku. Rabaty się nie łączą i dotyczą nowych umów. Koszt serwera wpisujecie sami: zależy od tego, czy
        to Wasz serwer, czy hosting. Hosting u nas — na życzenie, wycena osobno. Kwoty orientacyjne netto; wyliczenie
        nie stanowi oferty w rozumieniu art. 66 § 1 Kodeksu cywilnego.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" data-event="Koszt całkowity: kopia" onClick={kopiuj}>
          {status === "Skopiowano." ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
          Kopiuj
        </Button>
        <span role="status" className="text-sm text-muted-foreground">
          {status || "Tekst do budżetu wniosku albo planu zamówień."}
        </span>
      </div>
    </div>
  )
}
