import { withSeo } from "@/lib/seo"
import { BookingLink } from "@/components/booking-link"
import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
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

          <div className="prose prose-lg max-w-none mb-12">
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

          <Card className="mb-12">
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

          <Card className="mb-12">
            <CardHeader>
              <CardTitle>System BPP jest systemem otwartym</CardTitle>
              <CardDescription>
                Integracje z krajowymi i międzynarodowymi systemami, standardami wymiany danych oraz asystentami AI
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">PBN</h4>
                    <p className="text-xs text-muted-foreground">Polska Bibliografia Naukowa</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">POL-on</h4>
                    <p className="text-xs text-muted-foreground">System Informacji o Nauce</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">Primo</h4>
                    <p className="text-xs text-muted-foreground">system discovery Ex Libris</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">REST API</h4>
                    <p className="text-xs text-muted-foreground">API JSON: wyszukiwanie, odczyt i — po włączeniu — redagowanie</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">BibTeX</h4>
                    <p className="text-xs text-muted-foreground">wymiana danych w formacie BibTeX</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">DSpace</h4>
                    <p className="text-xs text-muted-foreground">repozytoria instytucjonalne</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">OAI-PMH</h4>
                    <p className="text-xs text-muted-foreground">udostępnianie metadanych agregatorom</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">Dublin Core</h4>
                    <p className="text-xs text-muted-foreground">standard metadanych</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">ORCID</h4>
                    <p className="text-xs text-muted-foreground">identyfikatory naukowców</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">Crossref</h4>
                    <p className="text-xs text-muted-foreground">metadane publikacji i DOI</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">PubMed</h4>
                    <p className="text-xs text-muted-foreground">import rekordów i identyfikatorów PMID</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">Google Scholar</h4>
                    <p className="text-xs text-muted-foreground">metadane cytowań i indeksacja prac</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">Serwer MCP</h4>
                    <p className="text-xs text-muted-foreground">dostęp dla asystentów AI</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">Logowanie SSO</h4>
                    <p className="text-xs text-muted-foreground">OpenID Connect, Microsoft 365, LDAP</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">XLSX / PDF</h4>
                    <p className="text-xs text-muted-foreground">eksport raportów i zestawień</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">CERIF</h4>
                    <p className="text-xs text-muted-foreground">eksport w standardzie euroCRIS</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">LDAP</h4>
                    <p className="text-xs text-muted-foreground">katalog kont uczelni</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">OpenID Connect</h4>
                    <p className="text-xs text-muted-foreground">logowanie przez dostawcę tożsamości</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">Odczyt PDF</h4>
                    <p className="text-xs text-muted-foreground">dane publikacji z pliku</p>
                  </div>
                </div>

                <div className="flex flex-col items-start space-y-3">
                  <div>
                    <h4 className="font-bold">CSV</h4>
                    <p className="text-xs text-muted-foreground">import i eksport tabel</p>
                  </div>
                </div>
              </div>

              <p className="mt-8 text-sm text-muted-foreground text-pretty">
                Przez serwer <strong>MCP</strong> dane BPP udostępnisz asystentom AI (Claude,
                ChatGPT) — pytania zwykłym językiem zamiast eksportu do arkusza.{" "}
                <Link
                  href="/bpp-ai" className="font-medium text-primary underline underline-offset-2 hover:no-underline"
                >
                  Asystent AI w BPP →
                </Link>
              </p>
            </CardContent>
          </Card>

          <div className="bg-muted/50 p-6 mb-12">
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
