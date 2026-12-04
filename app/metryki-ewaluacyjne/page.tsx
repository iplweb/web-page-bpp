import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { BarChart3, FileText, Target, Users } from "lucide-react"
import { BookingLink } from "@/components/booking-link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = withSeo("/metryki-ewaluacyjne", {
  title: "Metryki ewaluacyjne - Bibliografia Publikacji Pracowników",
  description:
    "Metryki ewaluacyjne w BPP: punkty i sloty każdego autora w każdej dyscyplinie, optymalizacja wyboru prac i zestawienia dla kierowników jednostek.",
})

const points = [
  {
    icon: Users,
    title: "Każdy autor, każda dyscyplina",
    description:
      "BPP ustala limit slotów z liczby N i wybiera prace, które w tym limicie dają najwięcej punktów. Od razu widać, kto ma wolne sloty, a kto prace na zapas.",
  },
  {
    icon: Target,
    title: "Optymalizacja dla całej uczelni",
    description:
      "System dobiera prace do slotów z uwzględnieniem limitów autorów, limitu 3N i ograniczeń dla monografii, osobno dla każdej raportowanej dyscypliny.",
  },
  {
    icon: FileText,
    title: "PDF dla kierownika jednostki",
    description:
      "Zestawienie z zaleceniami: jak wypada klinika, katedra czy zakład i co można jeszcze poprawić przed ewaluacją. Wersja beta.",
  },
  {
    icon: BarChart3,
    title: "Wykresy i Excel",
    description:
      "Filtry, statystyki zbiorcze, mapy ciepła i eksport do XLSX. Okresy 2022–2025 i 2026–2030 przełączasz jednym kliknięciem.",
  },
]

const shots = [
  {
    src: "/images/ewaluacja/tabela-metryk.webp",
    width: 1600,
    height: 1243,
    title: "Metryki autorów",
    text: "Średnia PKDaut na slot i wykorzystanie slotów dla każdego autora w każdej dyscyplinie.",
  },
  {
    src: "/images/ewaluacja/szczegoly-autora.webp",
    width: 1600,
    height: 1668,
    title: "Szczegóły autora",
    text: "Limit slotów, sloty wykorzystane i wolne, pozycja w jednostce oraz wykresy prac w latach.",
  },
  {
    src: "/images/ewaluacja/wykorzystanie-slotow.webp",
    width: 1600,
    height: 1368,
    title: "Wykorzystanie slotów",
    text: "Cała uczelnia na jednym ekranie: od razu widać, gdzie są wolne sloty.",
  },
  {
    src: "/images/ewaluacja/wyniki-optymalizacji.webp",
    width: 1600,
    height: 995,
    title: "Optymalizacja ewaluacji",
    text: "Prace dobrane do slotów tak, żeby dyscyplina zdobyła jak najwięcej punktów. Wyniki każdego autora pobierzesz do Excela.",
  },
]

const reportPages = [1, 2, 4]

export default function MetrykiEwaluacyjnePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <div className="container mx-auto max-w-5xl px-4 py-12">
          <div className="mb-12 text-center">
            <Badge variant="secondary" className="mb-4">
              nowość
            </Badge>
            <h1 className="mb-6 text-4xl font-bold text-balance">Metryki ewaluacyjne</h1>
            <p className="mx-auto max-w-3xl text-xl text-muted-foreground text-pretty">
              Ile punktów i slotów wnosi każdy autor w każdej dyscyplinie? Kto ma wolne sloty, a kto prace na zapas? BPP
              odpowiada na podstawie danych, które już w nim są.
            </p>
          </div>

          <div className="mb-16 grid gap-6 md:grid-cols-2">
            {points.map((point) => (
              <Card key={point.title}>
                <CardHeader>
                  <point.icon className="mb-2 h-10 w-10 text-primary" />
                  <CardTitle>{point.title}</CardTitle>
                  <CardDescription>{point.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <section className="mb-16">
            <h2 className="mb-3 text-center text-3xl font-bold text-balance">Raport, z którym kierownik idzie na zebranie</h2>
            <p className="mx-auto mb-6 max-w-3xl text-center text-muted-foreground text-pretty">
              Kto jest filarem jednostki, komu podziękować, kogo wesprzeć i ile punktów jest jeszcze do zdobycia. Z
              zaleceniami dla każdej grupy osób, gotowe w PDF.
            </p>
            <div className="mb-6 grid gap-4 sm:grid-cols-3">
              {reportPages.map((n) => (
                <a
                  key={n}
                  href="/pliki/przyklad-metryki-jednostki-dane-fikcyjne.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={`/images/ewaluacja/raport-pdf-${n}.webp`}
                    alt={`Przykładowy raport metryk jednostki, strona ${n}`}
                    width={910}
                    height={1287}
                    sizes="(max-width: 640px) 100vw, 330px"
                    className="h-auto w-full rounded-lg border shadow-sm"
                  />
                </a>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <a href="/pliki/przyklad-metryki-jednostki-dane-fikcyjne.pdf" target="_blank" rel="noopener noreferrer">
                  Pobierz raport jednostki (PDF)
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="/pliki/przyklad-metryki-wydzialu-dane-fikcyjne.pdf" target="_blank" rel="noopener noreferrer">
                  Pobierz raport wydziału (PDF)
                </a>
              </Button>
            </div>
          </section>

          <div className="mb-12 space-y-12">
            {shots.map((shot) => (
              <figure key={shot.src}>
                <figcaption className="mb-4">
                  <h2 className="text-2xl font-bold">{shot.title}</h2>
                  <p className="text-muted-foreground">{shot.text}</p>
                </figcaption>
                <Image
                  src={shot.src}
                  alt={`Zrzut ekranu BPP: ${shot.title}`}
                  width={shot.width}
                  height={shot.height}
                  sizes="(max-width: 1024px) 100vw, 992px"
                  className="h-auto w-full rounded-lg border shadow-sm"
                />
              </figure>
            ))}
            <p className="text-sm text-muted-foreground">
              Zrzuty i raporty wygenerowano na bazie demonstracyjnej, osoby i dane są fikcyjne. Metryki służą do planowania i nie są wynikiem
              ewaluacji.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <BookingLink>Umów rozmowę</BookingLink>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/cennik">Jaki masz budżet na BPP?</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
