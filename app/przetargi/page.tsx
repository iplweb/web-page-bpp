"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Zakladki } from "@/components/zakladki"
import { Footer } from "@/components/footer"
import { COMPANY } from "@/lib/company"
import { FRAGMENTS, OPZ, OPZ_FIELD_GROUPS, OPZ_TITLE, PITFALLS, type OpzField } from "./content"

const EMAIL = COMPANY.email

const fragments = FRAGMENTS

type OpzValues = Record<string, string | boolean>

const OPZ_FIELDS = OPZ_FIELD_GROUPS.flatMap((group) => group.fields)
const FIELD_BY_ID = Object.fromEntries(OPZ_FIELDS.map((field) => [field.id, field]))
const OPZ_INITIAL: OpzValues = Object.fromEntries(
  OPZ_FIELDS.map((field) => [field.id, field.initial ?? (field.kind === "toggle" ? false : "")]),
)
const OPZ_STORAGE_KEY = "bpp-opz"

// "migration" → a yes/no field is on; "server=Zamawiający" → a choice has that value.
function holds(condition: string | undefined, values: OpzValues) {
  if (!condition) return true
  const [id, expected] = condition.split("=")
  return expected === undefined ? values[id] === true : values[id] === expected
}

// Splits a template text into literal parts and field references.
function parts(text: string) {
  return text.split(/(\{\w+\})/).map((part) => {
    const match = part.match(/^\{(\w+)\}$/)
    return match ? { field: FIELD_BY_ID[match[1]] } : { text: part }
  })
}

function fieldValue(field: OpzField, values: OpzValues) {
  const value = String(values[field.id] ?? "").trim()
  return value || `[${field.hint ?? field.label}]`
}

function visibleBlocks(values: OpzValues) {
  return OPZ.filter((block) => holds(block.when, values))
    .map((block, index) => ({
      title: `${index + 1}. ${block.title}`,
      items: block.items.filter((item) => holds(item.when, values)),
    }))
    .filter((block) => block.items.length > 0)
}

function opzText(values: OpzValues) {
  const fill = (text: string) =>
    parts(text)
      .map((part) => ("field" in part && part.field ? fieldValue(part.field, values) : (part.text ?? "")))
      .join("")
  return [
    OPZ_TITLE,
    "",
    ...visibleBlocks(values).flatMap((block) => [block.title, ...block.items.map((item) => `- ${fill(item.text)}`), ""]),
  ].join("\n")
}

/** Fragmenty do wniosków z wartościami z formularza opisu zamówienia; puste pola zostają w nawiasach. */
function fillFragment(text: string, values: OpzValues) {
  const buyer = String(values.buyer ?? "").trim()
  let out = buyer ? text.replaceAll("[nazwa instytucji]", buyer) : text
  if (values.backups === "co tydzień") out = out.replace("codzienne kopie zapasowe", "cotygodniowe kopie zapasowe")
  return out
}

function readOpz(): OpzValues {
  try {
    const raw = localStorage.getItem(OPZ_STORAGE_KEY)
    return raw ? { ...OPZ_INITIAL, ...(JSON.parse(raw) as OpzValues) } : OPZ_INITIAL
  } catch (error) {
    // A broken value in storage: start from the defaults.
    console.error("Could not read the saved description:", error)
    return OPZ_INITIAL
  }
}

const fieldClass =
  "mt-1.5 w-full rounded-md border border-neutral-400 bg-white px-3 py-2 text-sm text-foreground transition-colors focus:border-amber-600"

const POWIAZANE = [
  ["/harmonogram", "Harmonogram wdrożenia"],
  ["/kwestionariusz", "Kwestionariusz wdrożeniowy"],
  ["/demo", "Zapytanie o demo i wdrożenie"],
]

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null)
  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
    } catch (error) {
      console.error("Clipboard write failed:", error)
      setCopied(`${key}:failed`)
    }
  }
  const label = (key: string) =>
    copied === key ? "Skopiowano" : copied === `${key}:failed` ? "Nie udało się skopiować" : "Kopiuj"
  return { copy, label }
}

const section = "mt-20 border-t border-border pt-16"

export default function PrzetargiPage() {
  const { copy, label } = useCopy()
  const [values, setValues] = useState<OpzValues>(OPZ_INITIAL)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setValues(readOpz())
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(OPZ_STORAGE_KEY, JSON.stringify(values))
    } catch (error) {
      // Storage full or blocked: the form still works, the values are just not kept.
      console.error("Could not save the description:", error)
    }
  }, [values, loaded])

  const setValue = (id: string, value: string | boolean) => setValues((current) => ({ ...current, [id]: value }))
  const text = opzText(values)

  const renderField = (field: OpzField) => {
    if (!holds(field.when, values)) return null
    const id = `opz-${field.id}`
    if (field.kind === "toggle") {
      return (
        <label key={field.id} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-foreground sm:col-span-2">
          <input
            type="checkbox"
            checked={values[field.id] === true}
            onChange={(event) => setValue(field.id, event.target.checked)} className="h-4 w-4 accent-amber-600"
          />
          {field.label}
        </label>
      )
    }
    return (
      <div key={field.id}>
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {field.label}
        </label>
        {field.link && (
          <Link
            href={field.link.href} className="ml-2 text-sm text-amber-700 underline underline-offset-4 hover:text-amber-800"
          >
            {field.link.text}
          </Link>
        )}
        {field.kind === "choice" ? (
          <select
            id={id}
            value={String(values[field.id])}
            onChange={(event) => setValue(field.id, event.target.value)}
            className={fieldClass}
          >
            {field.options?.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        ) : (
          <input
            id={id}
            type="text"
            value={String(values[field.id])}
            placeholder={field.hint}
            onChange={(event) => setValue(field.id, event.target.value)}
            className={fieldClass}
          />
        )}
      </div>
    )
  }

  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }))
    const link = document.createElement("a")
    link.href = url
    link.download = "opz-system-bibliograficzny.txt"
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container pb-24">
          <header className="pas">
            <h1>
              BPP w przetargu i we wniosku
            </h1>
            <p>
              Dla osób, które piszą opis przedmiotu zamówienia albo wniosek o finansowanie systemu do ewidencji publikacji. Wszystko na tej
              stronie można kopiować i zmieniać bez pytania o zgodę.
            </p>
          </header>
          <Zakladki />

          <aside className="uklad">
            <h2 className="text-[1.75rem]">Kto to pisze</h2>
            <div className="space-y-3">
              <p>
                IPL Michał Pasternak rozwija BPP i wdraża ten system, więc może być wykonawcą w Waszym postępowaniu. Materiały
                na tej stronie są ogólne, publiczne i takie same dla wszystkich. Nie są poradą prawną: opis dopasujcie
                samodzielnie i sprawdźcie z działem zamówień albo prawnikiem.
              </p>
              <p>
                Jeśli przed postępowaniem korzystacie z naszej pomocy (wycena, kwestionariusz, rozmowa o zakresie, serwis demo),
                sprawdźcie, czy nasz udział nie zakłóci konkurencji. Przekażcie pozostałym wykonawcom istotne informacje, które
                nam daliście albo od nas dostaliście, wyznaczcie odpowiedni termin składania ofert i opiszcie te środki w
                protokole postępowania. Jeśli przewagi nie da się usunąć inaczej, nasza oferta podlega wykluczeniu (art. 85 i
                art. 108 ust. 1 pkt 6 Pzp). Rozmowy z kilkoma wykonawcami najprościej poprowadzić jako wstępne konsultacje
                rynkowe (art. 84 Pzp).
              </p>
              <p className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
                {POWIAZANE.map(([href, text]) => (
                  <Link key={href} href={href} className="odsylacz">
                    {text}
                  </Link>
                ))}
              </p>
            </div>
          </aside>

          <section id="opz" className={section}>
            <h2>Wzór opisu przedmiotu zamówienia</h2>
            <p className="mt-4 max-w-[75ch] text-muted-foreground">
              Wymagania opisane funkcjami, a nie nazwą produktu. Uzupełnijcie pola poniżej: opis zmienia się od razu,
              a kopiujecie i pobieracie już wypełniony tekst. Czego nie uzupełnicie, zostaje w nawiasach kwadratowych.
              Wartości zostają w tej przeglądarce. Przed publikacją sprawdźcie treść z działem zamówień publicznych.
            </p>
            <form
              data-event-used="OPZ: użyty"
              onSubmit={(event) => event.preventDefault()} className="mt-8 space-y-8 border border-border bg-muted/40 p-6 sm:p-8"
            >
              {OPZ_FIELD_GROUPS.map((group) => (
                <fieldset key={group.title}>
                  <legend className="font-medium text-foreground">{group.title}</legend>
                  <div className="mt-3 grid gap-x-6 gap-y-4 sm:grid-cols-2">{group.fields.map(renderField)}</div>
                </fieldset>
              ))}
              <button
                type="button"
                onClick={() => setValues(OPZ_INITIAL)} className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                Przywróć wartości domyślne
              </button>
            </form>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" data-event="OPZ: kopia" onClick={() => copy("opz", text)} className="inline-flex min-h-12 items-center border-2 border-foreground bg-foreground px-5 py-2.5 font-semibold text-white hover:bg-[#4a240d]">
                {label("opz") === "Kopiuj" ? "Kopiuj cały opis" : label("opz")}
              </button>
              <button type="button" data-event="OPZ: pobranie" onClick={download} className="inline-flex min-h-12 items-center border-2 border-foreground px-5 py-2.5 font-semibold hover:bg-foreground hover:text-white">
                Pobierz jako plik tekstowy
              </button>
            </div>
            <div className="mt-8 border border-border bg-card p-6 sm:p-8">
              <h3>{OPZ_TITLE}</h3>
              {visibleBlocks(values).map((block) => (
                <div key={block.title} className="mt-6">
                  <h4 className="font-medium text-foreground">{block.title}</h4>
                  <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-muted-foreground marker:text-amber-600">
                    {block.items.map((item) => (
                      <li key={item.text}>
                        {parts(item.text).map((part, index) =>
                          "field" in part && part.field ? (
                            <mark
                              key={index}
                              className={`rounded px-0.5 ${
                                String(values[part.field.id] ?? "").trim()
                                  ? "bg-amber-100 text-foreground"
                                  : "bg-[#fbc78c] text-foreground"
                              }`}
                            >
                              {fieldValue(part.field, values)}
                            </mark>
                          ) : (
                            part.text
                          ),
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="pulapki" className={section}>
            <h2>Na co uważać w kryteriach</h2>
            <p className="mt-4 max-w-[75ch] text-muted-foreground">
              Najczęstsze zapisy, przez które przetarg na system bibliograficzny kończy się jedną ofertą, wysoką ceną albo zależnością od jednego dostawcy.
            </p>
            <dl className="mt-8 grid gap-x-12 md:grid-cols-2">
              {PITFALLS.map(({ title, text }) => (
                <div key={title} className="border-t border-border py-5">
                  <dt className="font-medium text-foreground">{title}</dt>
                  <dd className="mt-2 text-sm text-muted-foreground">{text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="wartosc" className={section}>
            <h2>Szacowanie wartości zamówienia</h2>
            <div className="mt-4 max-w-[75ch] space-y-3 text-muted-foreground">
              <p>
                Do planu zamówień albo budżetu wniosku: w{" "}
                <Link href="/cennik" className="text-amber-700 underline underline-offset-4 hover:text-amber-800">
                  cenniku
                </Link>{" "}
                przesuńcie suwak budżetu. Jeśli nie wiecie jeszcze, czego będziecie potrzebować, jest tam gotowy tekst do
                wklejenia do planu. Koszt na 3–5 lat, z serwerem, policzy{" "}
                <Link
                  href="/cennik#koszt-calkowity" className="text-amber-700 underline underline-offset-4 hover:text-amber-800"
                >
                  kalkulator kosztu całkowitego
                </Link>
                . To szacunek orientacyjny i ceny jednej firmy:
                do ustalenia wartości zamówienia zbierzcie też ceny innych dostawców i policzcie cały okres umowy.
              </p>
              <p>
                Jeśli potrzebna jest oferta do rozeznania rynku, napiszcie na{" "}
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent("BPP: wycena do rozeznania rynku")}`}
                  className="text-amber-700 underline underline-offset-4 hover:text-amber-800"
                >
                  {EMAIL}
                </a>
                . Najszybciej pójdzie z wypełnionym{" "}
                <Link href="/kwestionariusz" className="text-amber-700 underline underline-offset-4 hover:text-amber-800">
                  kwestionariuszem wdrożeniowym
                </Link>
                .
              </p>
            </div>
          </section>

          <section id="wnioski" className={section}>
            <h2>Fragmenty do wniosków</h2>
            <p className="mt-4 max-w-[75ch] text-muted-foreground">
              Gotowe akapity do wniosku o finansowanie. Nazwę instytucji i częstotliwość kopii zapasowych bierzemy z
              formularza opisu zamówienia powyżej; pozostałe nawiasy uzupełnijcie i dopasujcie do wymagań programu.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {fragments.map(({ title, text: raw }) => {
                const text = fillFragment(raw, values)
                return (
                <article key={title} className="flex flex-col border border-border bg-card p-6">
                  <h3>{title}</h3>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{text}</p>
                  <button
                    type="button"
                    data-event="Fragment do wniosku: kopia"
                    onClick={() => copy(title, text)} className="mt-5 self-start inline-flex min-h-12 items-center border-2 border-foreground px-5 py-2.5 font-semibold hover:bg-foreground hover:text-white"
                  >
                    {label(title)}
                  </button>
                </article>
                )
              })}
            </div>
          </section>
        </div>

      </main>
      <Footer />
    </div>
  )
}
