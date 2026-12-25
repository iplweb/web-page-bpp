import { withSeo } from "@/lib/seo"
import { BookingLink } from "@/components/booking-link"
import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Zakladki } from "@/components/zakladki"
import { Integracje } from "@/components/integracje"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ROK_STARTU, latRozwojuBpp, odmienLata } from "@/lib/staz"
import Link from "next/link"
import { Calendar } from "lucide-react"
import { SchematArchitektury } from "@/components/schemat-architektury"

export const metadata: Metadata = withSeo("/o-systemie", {
  title: "O systemie - Bibliografia Publikacji Pracowników",
  description: "Architektura, integracje i historia systemu BPP — system bibliograficzny klasy CRIS, open source, do zarządzania dorobkiem naukowym jednostek badawczych.",
})


export default function AboutPage() {
  const latRozwoju = latRozwojuBpp()

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <div className="container pb-24">
          <div className="pas">
            <h1>Bibliografia Publikacji Pracowników</h1>
            <p>
              System informatyczny rozwijany od {ROK_STARTU} roku (
              <span suppressHydrationWarning>
                {latRozwoju} {odmienLata(latRozwoju)}
              </span>
              ), przeznaczony do katalogowania informacji o publikacjach pracowników jednostek naukowych.
            </p>
          </div>

          <Zakladki />

          <div id="opis" className="mb-8 space-y-4 text-lg">
            <p>
              Bibliografia Publikacji Pracowników (w skrócie BPP) to zaawansowany system informatyczny stworzony
              specjalnie dla potrzeb jednostek naukowych. Oprogramowanie umożliwia kompleksowe zarządzanie dorobkiem
              naukowym pracowników uczelni, od wprowadzania publikacji po generowanie szczegółowych raportów.
            </p>

            <p>
              System został zaprojektowany z myślą o maksymalnej funkcjonalności przy zachowaniu prostoty użytkowania.
              Interfejs jest przyjazny dla użytkownika końcowego, a jednocześnie oferuje zaawansowane możliwości
              analityczne i raportowe.
            </p>
          </div>

          <p className="mb-12 text-muted-foreground">
            Ile pamięci i miejsca na dysku potrzebuje serwer, na jakim systemie działa BPP i czego potrzebują
            użytkownicy — przeczytasz na stronie{" "}
            <Link href="/wymagania" className="font-medium text-primary underline underline-offset-2 hover:no-underline">
              Wymagania systemowe
            </Link>
            . Dane z dotychczasowego systemu przeniesiemy do BPP — zobacz{" "}
            <Link
              href="/harmonogram#migracja" className="font-medium text-primary underline underline-offset-2 hover:no-underline"
            >
              Migracja danych
            </Link>
            .
          </p>

          <Card id="architektura" className="mb-12">
            <CardHeader>
              <CardTitle>Architektura modularna</CardTitle>
              <CardDescription>
                Kilkanaście współpracujących usług, każda z własnym przydziałem pamięci i procesora. Cały zestaw
                instaluje się i aktualizuje jednym poleceniem.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SchematArchitektury />
            </CardContent>
          </Card>

          <section id="integracje" className="mb-20 border-t border-border pt-14">
            <h2>System BPP jest systemem otwartym</h2>
            <p>Integracje z krajowymi i międzynarodowymi systemami, standardami wymiany danych oraz asystentami AI</p>
            <Integracje />
              <p className="mt-10 text-pretty">
                Przez serwer <strong>MCP</strong> dane BPP udostępnisz asystentom AI (Claude,
                ChatGPT) — pytania zwykłym językiem zamiast eksportu do arkusza.{" "}
                <Link
                  href="/bpp-ai" className="font-medium text-primary underline underline-offset-2 hover:no-underline"
                >
                  Asystent AI w BPP →
                </Link>
              </p>
          </section>

          <div id="licencja" className="bg-muted/50 p-6 mb-12">
            <h3 className="mb-4">Licencja i koszt</h3>
            <p className="mb-4">
              Od kwietnia 2017 roku oprogramowanie dostępne jest na <strong>otwartoźródłowej licencji MIT</strong>, co
              oznacza brak jakichkolwiek dodatkowych opłat licencyjnych. System można swobodnie używać, modyfikować i
              dystrybuować.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild>
                <Link href="/demo">Zamów serwis demo</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/zrodla">Pobierz BPP</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/deweloperzy">Zobacz kod źródłowy</Link>
              </Button>
            </div>
          </div>

          <div>
            <h3 className="mb-4">Potrzebujesz pomocy z wdrożeniem?</h3>
            <p className="text-muted-foreground mb-6">
              Skorzystaj z profesjonalnego wsparcia komercyjnego lub skontaktuj się z nami
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <BookingLink>
                  <Calendar className="mr-2 h-5 w-5" />
                  Umów spotkanie
                </BookingLink>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/kontakt">Skontaktuj się</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
