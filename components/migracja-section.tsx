import Link from "next/link"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const DOCS = "https://iplweb.github.io/bpp"

const ZRODLA = [
  {
    title: "PBN",
    description: "Pobieramy z Polskiej Bibliografii Naukowej dorobek uczelni: prace, autorów, źródła i oświadczenia.",
  },
  {
    title: "DSpace",
    description: "Przenosimy opisy prac z repozytorium instytucjonalnego DSpace.",
  },
  {
    title: "Inne systemy bibliograficzne",
    description:
      "Przenosimy dane z innych systemów bibliograficznych (np. Expertus), także własnościowych, na podstawie eksportu z dotychczasowego systemu. Mamy w tym bardzo bogate doświadczenie.",
  },
]

const KROKI = [
  {
    title: "Próbka danych",
    text: "Przed rozpoczęciem prac oglądamy próbkę eksportu z obecnego systemu, w miarę możliwości bez danych osobowych. Wtedy wiadomo, co i jak przeniesiemy.",
  },
  {
    title: "Konwersja",
    text: "Przenosimy publikacje, autorów, jednostki i źródła. Sama konwersja trwa zwykle 2–6 tygodni; weryfikacja i deduplikacja to osobne kroki. W sprawach niejednoznacznych rekordów decyzję podejmuje biblioteka.",
  },
  {
    title: "Raport przed i po",
    text: "Dostajecie raport z liczbą rekordów w starym systemie i w BPP.",
  },
  {
    title: "Weryfikacja danych",
    text: "BPP porównuje swoje dane z PBN i pokazuje, czego brakuje po której stronie. Wskazuje też prace, w których dyscyplina przy autorze nie zgadza się z dyscypliną przypisaną mu na dany rok.",
  },
  {
    title: "Deduplikacja",
    text: "Deduplikator autorów i deduplikator źródeł wyszukują i scalają rekordy wpisane dwa razy. Deduplikator publikacji wskazuje prace, które wyglądają na tę samą pracę wpisaną ponownie.",
  },
]

const linkClass = "font-medium text-primary hover:underline"

export function MigracjaSection() {
  return (
    <section id="migracja" className="mt-16 scroll-mt-24">
      <h2 className="mb-3 text-3xl font-bold text-balance">Migracja z innego systemu</h2>
      <p className="mb-8 max-w-3xl text-lg text-muted-foreground text-pretty">
        Przenosimy dorobek z dotychczasowego systemu do BPP, sprawdzamy go z PBN i porządkujemy duplikaty.
      </p>
          <div className="mb-16 grid gap-6 md:grid-cols-3">
        {ZRODLA.map((zrodlo) => (
          <Card key={zrodlo.title}>
        <CardHeader>
          <CardTitle>{zrodlo.title}</CardTitle>
          <CardDescription className="text-base">{zrodlo.description}</CardDescription>
        </CardHeader>
          </Card>
        ))}
      </div>

      <div className="mb-12">
        <h3 className="mb-4 text-2xl font-semibold text-balance">Jak przebiega migracja</h3>
        <ol className="border-t">
          {KROKI.map((krok, i) => (
        <li key={krok.title} className="grid gap-2 border-b py-5 sm:grid-cols-[3rem_1fr]">
          <span className="text-2xl font-bold text-primary tabular-nums">{i + 1}.</span>
          <div>
            <h4 className="text-lg font-semibold">{krok.title}</h4>
            <p className="mt-1 text-muted-foreground text-pretty">{krok.text}</p>
          </div>
        </li>
          ))}
        </ol>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a
        href={`${DOCS}/redaktor/pbn-wysylka-i-synchronizacja/#import-pobieranie-komparatory`}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
          >
        Import z PBN i porównanie danych →
          </a>
          <a href={`${DOCS}/redaktor/duplikaty/`} target="_blank" rel="noopener noreferrer" className={linkClass}>
        Deduplikator autorów i źródeł →
          </a>
          <a
        href={`${DOCS}/redaktor/duplikaty-publikacji/`}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
          >
        Deduplikator publikacji →
          </a>
        </p>
      </div>

      <div className="rounded-lg border bg-muted/40 p-6">
        <h3 className="mb-2 text-xl font-semibold">Ile to kosztuje</h3>
        <p className="text-muted-foreground text-pretty">
          Konwersja danych z dotychczasowego systemu jest w cenie opieki, a duże migracje z wielu systemów wyceniamy osobno — patrz{" "}
          <Link href="/cennik" className={linkClass}>
        cennik
          </Link>
          .
        </p>
      </div>
    </section>
  )
}
