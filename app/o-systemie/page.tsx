import { withSeo } from "@/lib/seo"
import { BookingLink } from "@/components/booking-link"
import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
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
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="mb-12">
            <Badge variant="secondary" className="mb-4">
              O systemie
            </Badge>
            <h1 className="text-4xl font-bold mb-6">Bibliografia Publikacji Pracowników</h1>
            <p className="text-xl text-muted-foreground text-pretty">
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
              href="/harmonogram#migracja"
              className="font-medium text-primary underline underline-offset-2 hover:no-underline"
            >
              Migracja danych
            </Link>
            .
          </p>

          <Card className="mb-12 animate-fade-in">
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

          <Card className="mb-12 card-hover animate-fade-in">
            <CardHeader>
              <CardTitle>System BPP jest systemem otwartym</CardTitle>
              <CardDescription>
                Integracje z krajowymi i międzynarodowymi systemami, standardami wymiany danych oraz asystentami AI
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6 animate-stagger">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-sm">PBN</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">PBN</h4>
                    <p className="text-xs text-muted-foreground">Polska Bibliografia Naukowa</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-green-600 font-bold text-xs">POL-on</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">POL-on</h4>
                    <p className="text-xs text-muted-foreground">System Informacji o Nauce</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center">
                    <span className="text-purple-600 font-bold text-sm">Primo</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Primo</h4>
                    <p className="text-xs text-muted-foreground">system discovery Ex Libris</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center">
                    <span className="text-orange-600 font-bold text-xs">JSON</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">REST API</h4>
                    <p className="text-xs text-muted-foreground">API JSON: wyszukiwanie, odczyt i — po włączeniu — redagowanie</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-red-100 rounded-lg flex items-center justify-center">
                    <span className="text-red-600 font-bold text-xs">BibTeX</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">BibTeX</h4>
                    <p className="text-xs text-muted-foreground">wymiana danych w formacie BibTeX</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-teal-100 rounded-lg flex items-center justify-center">
                    <span className="text-teal-600 font-bold text-xs">DSpace</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">DSpace</h4>
                    <p className="text-xs text-muted-foreground">repozytoria instytucjonalne</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <span className="text-indigo-600 font-bold text-sm">OAI</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">OAI-PMH</h4>
                    <p className="text-xs text-muted-foreground">udostępnianie metadanych agregatorom</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-pink-100 rounded-lg flex items-center justify-center">
                    <span className="text-pink-600 font-bold text-sm">DC</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Dublin Core</h4>
                    <p className="text-xs text-muted-foreground">standard metadanych</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-lime-100 rounded-lg flex items-center justify-center">
                    <span className="text-lime-700 font-bold text-xs">ORCID</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">ORCID</h4>
                    <p className="text-xs text-muted-foreground">identyfikatory naukowców</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-sky-100 rounded-lg flex items-center justify-center">
                    <span className="text-sky-600 font-bold text-xs">Crossref</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Crossref</h4>
                    <p className="text-xs text-muted-foreground">metadane publikacji i DOI</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-cyan-100 rounded-lg flex items-center justify-center">
                    <span className="text-cyan-700 font-bold text-xs">PubMed</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">PubMed</h4>
                    <p className="text-xs text-muted-foreground">import rekordów i identyfikatorów PMID</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-rose-100 rounded-lg flex items-center justify-center">
                    <span className="text-rose-600 font-bold text-xs">Scholar</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Google Scholar</h4>
                    <p className="text-xs text-muted-foreground">metadane cytowań i indeksacja prac</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-amber-100 rounded-lg flex items-center justify-center">
                    <span className="text-amber-700 font-bold text-sm">MCP</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Serwer MCP</h4>
                    <p className="text-xs text-muted-foreground">dostęp dla asystentów AI</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-violet-100 rounded-lg flex items-center justify-center">
                    <span className="text-violet-700 font-bold text-sm">SSO</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Logowanie SSO</h4>
                    <p className="text-xs text-muted-foreground">OpenID Connect, Microsoft 365, LDAP</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <span className="text-emerald-700 font-bold text-xs">XLSX</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">XLSX / PDF</h4>
                    <p className="text-xs text-muted-foreground">eksport raportów i zestawień</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center">
                    <span className="text-slate-700 font-bold text-xs">CERIF</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">CERIF</h4>
                    <p className="text-xs text-muted-foreground">eksport w standardzie euroCRIS</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-zinc-100 rounded-lg flex items-center justify-center">
                    <span className="text-zinc-700 font-bold text-xs">LDAP</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">LDAP</h4>
                    <p className="text-xs text-muted-foreground">katalog kont uczelni</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-fuchsia-100 rounded-lg flex items-center justify-center">
                    <span className="text-fuchsia-700 font-bold text-xs">OIDC</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">OpenID Connect</h4>
                    <p className="text-xs text-muted-foreground">logowanie przez dostawcę tożsamości</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center">
                    <span className="text-orange-700 font-bold text-xs">PDF</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Odczyt PDF</h4>
                    <p className="text-xs text-muted-foreground">dane publikacji z pliku</p>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 bg-stone-100 rounded-lg flex items-center justify-center">
                    <span className="text-stone-700 font-bold text-xs">CSV</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">CSV</h4>
                    <p className="text-xs text-muted-foreground">import i eksport tabel</p>
                  </div>
                </div>
              </div>

              <p className="mt-8 text-sm text-muted-foreground text-pretty">
                <strong>Nowość:</strong> przez serwer <strong>MCP</strong> dane BPP udostępnisz asystentom AI (Claude,
                ChatGPT) — pytania zwykłym językiem zamiast eksportu do arkusza.{" "}
                <Link
                  href="/bpp-ai"
                  className="font-medium text-primary underline underline-offset-2 hover:no-underline"
                >
                  Sztuczna inteligencja w BPP →
                </Link>
              </p>
            </CardContent>
          </Card>

          <div className="bg-muted/50 rounded-lg p-6 mb-12">
            <h3 className="text-xl font-semibold mb-4">Licencja i koszt</h3>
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

          <div className="text-center">
            <h3 className="text-2xl font-semibold mb-4">Potrzebujesz pomocy z wdrożeniem?</h3>
            <p className="text-muted-foreground mb-6">
              Skorzystaj z profesjonalnego wsparcia komercyjnego lub skontaktuj się z nami
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
