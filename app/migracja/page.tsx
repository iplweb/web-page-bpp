import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BookingLink } from "@/components/booking-link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = withSeo("/migracja", {
  title: "Migracja z innego systemu - Bibliografia Publikacji Pracowników",
  description:
    "Przeniesienie danych do BPP z PBN, z repozytorium DSpace, ze starszych systemów (np. Expertus) i z innych systemów, także własnościowych: próbka danych, konwersja, raport liczby rekordów przed i po, weryfikacja z PBN i deduplikacja.",
})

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
    title: "Starsze systemy, np. Expertus",
    description: "Importujemy dane także z systemów, które mają już swoje lata, m.in. z systemu Expertus.",
  },
  {
    title: "Inne systemy",
    description:
      "Importujemy dane z przeróżnych systemów, także własnościowych. Mamy w tym bardzo bogate doświadczenie.",
  },
]

const KROKI = [
  {
    title: "Próbka danych",
    text: "Przed rozpoczęciem prac oglądamy próbkę eksportu z obecnego systemu, w miarę możliwości bez danych osobowych. Wtedy wiadomo, co i jak przeniesiemy.",
  },
  {
    title: "Konwersja",
    text: "Przenosimy publikacje, autorów, jednostki i źródła. Zwykle 2–6 tygodni. W sprawach niejednoznacznych rekordów decyzję podejmuje biblioteka.",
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

export default function MigracjaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container mx-auto max-w-5xl px-4 py-12">
          <div className="mb-12 text-center">
            <h1 className="mb-6 text-4xl font-bold text-balance">Migracja z innego systemu</h1>
            <p className="mx-auto max-w-3xl text-xl text-muted-foreground text-pretty">
              Przenosimy dorobek z dotychczasowego systemu do BPP, sprawdzamy go z PBN i porządkujemy duplikaty.
            </p>
          </div>

          <div className="mb-16 grid gap-6 md:grid-cols-2">
            {ZRODLA.map((zrodlo) => (
              <Card key={zrodlo.title}>
                <CardHeader>
                  <CardTitle>{zrodlo.title}</CardTitle>
                  <CardDescription className="text-base">{zrodlo.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <section id="przebieg" className="mb-16 scroll-mt-24">
            <h2 className="mb-6 text-3xl font-bold text-balance">Jak to przebiega</h2>
            <ol className="border-t">
              {KROKI.map((krok, i) => (
                <li key={krok.title} className="grid gap-2 border-b py-5 sm:grid-cols-[3rem_1fr]">
                  <span className="text-2xl font-bold text-primary tabular-nums">{i + 1}.</span>
                  <div>
                    <h3 className="text-lg font-semibold">{krok.title}</h3>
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
          </section>

          <section className="mb-16 rounded-lg border bg-muted/40 p-6">
            <h2 className="mb-2 text-xl font-semibold">Ile to kosztuje i ile trwa</h2>
            <p className="text-muted-foreground text-pretty">
              Konwersja danych z dotychczasowego systemu jest w cenie opieki, a duże migracje z wielu systemów wyceniamy osobno — patrz{" "}
              <Link href="/cennik" className={linkClass}>
                cennik
              </Link>
              . Gdzie migracja mieści się w całym wdrożeniu, pokazuje{" "}
              <Link href="/harmonogram" className={linkClass}>
                harmonogram wdrożenia
              </Link>
              .
            </p>
          </section>

          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <BookingLink>Umów rozmowę</BookingLink>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/kwestionariusz">Wypełnij kwestionariusz</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
