import type { Metadata } from "next"
import { withSeo } from "@/lib/seo"
import { BookingLink } from "@/components/booking-link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AnnouncementBanner } from "@/components/announcement-banner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { BookOpen, Bot, Users, BarChart3, Download, Upload, Network, Award, Globe, Shield, Calendar, Sparkles, ArrowRight, Search, Unlock, PencilLine } from "lucide-react"
import Image from "next/image"
import { latRozwojuBpp, odmienLata } from "@/lib/staz"

export const metadata: Metadata = withSeo("/", {
  title: "Bibliografia Publikacji Pracowników - System zarządzania publikacjami naukowymi",
  description:
    "Profesjonalny system bibliograficzny klasy CRIS do katalogowania publikacji pracowników jednostek naukowych. Oprogramowanie open source na licencji MIT.",
})

export default function HomePage() {
  const latRozwoju = latRozwojuBpp()

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Kompaktowy, rotujący banner ogłoszeń (zamiast trzech dużych paneli) */}
        <AnnouncementBanner />

        {/* Hero Section */}
        <section className="pt-20 pb-2 px-4 text-center bg-gradient-to-b from-background to-muted/20">
          <div className="container mx-auto max-w-4xl">
            {/* Logo jest nagłówkiem strony: wyszukiwarki czytają <h1> z tekstu alternatywnego. */}
            <h1 className="mb-8 animate-fade-in">
              <Image
                src="/images/logo-bpp-large.webp"
                alt="Bibliografia Publikacji Pracowników — system bibliograficzny klasy CRIS"
                width={600}
                height={200}
                className="mx-auto"
                priority
              />
            </h1>

            <Badge variant="secondary" className="mb-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Oprogramowanie Open Source
            </Badge>

            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.3s" }}>
              Profesjonalny system bibliograficzny klasy CRIS do katalogowania i zarządzania publikacjami pracowników jednostek
              naukowych. Modyfikowany pod najdrobniejsze zarządzenia Ministerstwa czy wahnięcia API PBN-u. Przez{" "}
              <span suppressHydrationWarning>
                {latRozwoju} {odmienLata(latRozwoju)}
              </span>{" "}
              tworzony dla ludzi, zaś od 2026 również z myślą o maszynach. O dorobek uczelni zapytasz zwyczajnie —
              po polsku, wprost w BPP albo przez swojego asystenta AI, podłączonego natywnym serwerem MCP.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <Button size="lg" asChild>
                <Link href="/demo">Zamów serwis demo</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/o-systemie">Dowiedz się więcej</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/wyszukiwanie-ai">
                  <Sparkles className="mr-2 h-5 w-5 text-primary" />
                  Wyszukiwanie AI
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/bpp-cris">
                  <Globe className="mr-2 h-5 w-5 text-primary" />
                  BPP-CRIS
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="pt-2 pb-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-16 animate-fade-in">
              <Image
                src="/images/bpp-integracje.svg"
                alt="Schemat wymiany danych BPP — wejścia (zgłoszenia przez formularz, PBN, Crossref, Web of Science, DSpace), BPP jako centralny hub informacji naukowej, wyjścia (PBN, OAI-PMH, API, serwer MCP dla modeli językowych, DSpace, raporty dla uczelni, ewaluacja z optymalizacją, wizualizacje, profile naukowców, strona WWW instytucji) oraz wyszukiwanie (zapytania QL, pełny tekst, formularz GUI, przeglądanie, język naturalny LLM, sztuczna inteligencja MCP)"
                width={2000}
                height={1800}
                className="mx-auto mb-10 w-full max-w-4xl h-auto rounded-xl shadow-sm"
              />
              <h2 className="text-3xl font-bold mb-4">Kluczowe możliwości systemu</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Kompleksowe rozwiązanie do zarządzania dorobkiem naukowym pracowników uczelni
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-stagger">
              <Card>
                <CardHeader>
                  <BookOpen className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Katalogowanie publikacji</CardTitle>
                  <CardDescription>
                    Dokumentowanie różnego typu publikacji: książki, artykuły, materiały konferencyjne
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Users className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Zarządzanie autorami</CardTitle>
                  <CardDescription>
                    Tworzenie wykazów dorobku naukowego pracowników przy awansach i konkursach
                  </CardDescription>
                </CardHeader>
              </Card>

              <Link href="/mozliwosci#raporty" className="group block">
                <Card className="card-hover h-full">
                  <CardHeader>
                    <BarChart3 className="h-10 w-10 text-primary mb-2" />
                    <CardTitle>Raporty i analizy</CardTitle>
                    <CardDescription>
                      Generowanie raportów dla jednostek, wydziałów i indywidualnych autorów oraz metryki
                      ewaluacyjne
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="inline-flex items-center text-sm font-medium text-primary">
                      Raporty i metryki ewaluacyjne
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>

              <Card>
                <CardHeader>
                  <Search className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Wyszukiwanie i przeglądanie</CardTitle>
                  <CardDescription>
                    Pełnotekstowe wyszukiwanie, filtry i zaawansowane zapytania w publicznym katalogu
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Download className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Import danych</CardTitle>
                  <CardDescription>
                    Automatyczne pobieranie danych z krajowych i światowych źródeł
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">PBN</Badge>
                    <Badge variant="secondary">DSpace</Badge>
                    <Badge variant="secondary">Crossref</Badge>
                    <Badge variant="secondary">Web of Science</Badge>
                    <Badge variant="secondary">BibTeX</Badge>
                    <Badge variant="secondary">Plik PDF</Badge>
                    <Badge variant="secondary">Zgłoszenia prac</Badge>
                    <Badge variant="secondary">Inne</Badge>
                  </div>
                  <Link
                    href="/harmonogram#migracja"
                    className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
                  >
                    Przeniesiemy też dane z Waszego dotychczasowego systemu →
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Upload className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Eksport danych</CardTitle>
                  <CardDescription>
                    Udostępnianie i wymiana danych z systemami zewnętrznymi
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">PBN</Badge>
                    <Badge variant="secondary">DSpace</Badge>
                    <Badge variant="secondary">JSON API</Badge>
                    <Badge variant="secondary">OAI-PMH</Badge>
                    <Badge variant="secondary">Strona WWW</Badge>
                    <Badge variant="secondary">BibTeX</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Dwa kafle na całą szerokość: 12 pozostałych wypełnia rzędy po 2 i po 3. */}
              <Link href="/mozliwosci#redagowanie" className="group block md:col-span-2 lg:col-span-3">
                <Card className="card-hover h-full">
                  <CardHeader>
                    <PencilLine className="h-10 w-10 text-primary mb-2" />
                    <CardTitle>Redagowanie</CardTitle>
                    <CardDescription>
                      Moduł dla bibliotekarzy i redaktorów: wprowadzanie, poprawianie i porządkowanie bazy publikacji
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Wyszukiwanie po tytule, autorze, DOI i ISBN</Badge>
                      <Badge variant="secondary">Dodawanie po DOI, z PBN i BibTeX</Badge>
                      <Badge variant="secondary">Uzupełnianie z Crossref i PBN</Badge>
                      <Badge variant="secondary">Historia zmian z przywracaniem wersji</Badge>
                      <Badge variant="secondary">Wykrywanie duplikatów</Badge>
                      <Badge variant="secondary">Kosz</Badge>
                      <Badge variant="secondary">Uprawnienia przez grupy</Badge>
                    </div>
                    <span className="mt-4 inline-flex items-center text-sm font-medium text-primary">
                      Możliwości redagowania
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/wyszukiwanie-ai" className="group block md:col-span-2 lg:col-span-3">
                <Card className="card-hover h-full border-primary/40 bg-primary/5">
                  <CardHeader>
                    <Sparkles className="h-10 w-10 text-primary mb-2" />
                    <CardTitle>Wyszukiwanie AI</CardTitle>
                    <CardDescription>
                      Redaktor pyta własnymi słowami, a BPP zamienia pytanie na zapytanie do bazy i pokazuje wynik
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">„wspólne prace Kowalskiego i Nowaka”</Badge>
                      <Badge variant="secondary">„publikacje bez DOI z lat 2021–2022”</Badge>
                      <Badge variant="secondary">„najlepsi autorzy Wydziału Prawa”</Badge>
                      <Badge variant="secondary">„ile prac miał każdy wydział”</Badge>
                    </div>
                    <span className="mt-4 inline-flex items-center text-sm font-medium text-primary">
                      Przykłady pytań i odpowiedzi
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/bpp-ai" className="group block">
                <Card className="card-hover h-full">
                  <CardHeader>
                    <Bot className="h-10 w-10 text-primary mb-2" />
                    <CardTitle>Asystent AI przez serwer MCP</CardTitle>
                    <CardDescription>
                      Podłącz bazę do Claude, ChatGPT lub innego asystenta i pytaj o dorobek naukowy zwykłym językiem
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="inline-flex items-center text-sm font-medium text-primary">
                      Poznaj BPP-MCP
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>

              <Card>
                <CardHeader>
                  <Network className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Federacje</CardTitle>
                  <CardDescription>
                    Obsługa wielu instytucji na jednej instalacji oprogramowania
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Award className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Wsparcie ewaluacji</CardTitle>
                  <CardDescription>
                    Automatyczna punktacja wg list MNiSW, analiza slotów i przygotowanie danych do ewaluacji
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Unlock className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Open Access</CardTitle>
                  <CardDescription>
                    Automatyczna klasyfikacja i monitorowanie publikacji w otwartym dostępie
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Globe className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Dostęp przez WWW</CardTitle>
                  <CardDescription>Interfejs webowy dostępny z każdego urządzenia i przeglądarki</CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Shield className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Licencja MIT</CardTitle>
                  <CardDescription>Oprogramowanie open source bez dodatkowych opłat licencyjnych</CardDescription>
                </CardHeader>
              </Card>
            </div>

            <div className="mt-10 text-center">
              <Button size="lg" variant="outline" asChild>
                <Link href="/mozliwosci">
                  Wszystkie możliwości systemu
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 px-4 bg-muted/20">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-bold mb-12 animate-fade-in">BPP w skrócie</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-stagger">
              <div className="bg-card p-8 rounded-lg border">
                <div className="text-4xl font-bold text-primary mb-2" suppressHydrationWarning>
                  {latRozwoju}
                </div>
                <div className="text-muted-foreground" suppressHydrationWarning>
                  {odmienLata(latRozwoju)} rozwoju
                </div>
              </div>
              <div className="bg-card p-8 rounded-lg border">
                <div className="text-4xl font-bold text-primary mb-2">MIT</div>
                <div className="text-muted-foreground">licencja open source</div>
              </div>
              <div className="bg-card p-8 rounded-lg border">
                <div className="text-4xl font-bold text-primary mb-2">0 zł</div>
                <div className="text-muted-foreground">za licencję</div>
              </div>
              <div className="bg-card p-8 rounded-lg border">
                <div className="text-4xl font-bold text-primary mb-2">7+</div>
                <div className="text-muted-foreground">aktywnych wdrożeń</div>
              </div>
              <div className="bg-card p-8 rounded-lg border">
                <div className="text-4xl font-bold text-primary mb-2">15+</div>
                <div className="text-muted-foreground">integracji i standardów wymiany danych</div>
              </div>
              <div className="bg-card p-8 rounded-lg border">
                <div className="text-4xl font-bold text-primary mb-2">AI</div>
                <div className="text-muted-foreground">natywny serwer MCP</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto text-center animate-fade-in">
            <h2 className="text-3xl font-bold mb-4">Chcesz zobaczyć BPP u siebie?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Zamów serwis demonstracyjny lub skontaktuj się z nami w sprawie wdrożenia
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <BookingLink>
                  <Calendar className="mr-2 h-5 w-5" />
                  Umów spotkanie
                </BookingLink>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/demo">Zamów serwis demo</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/kontakt">Skontaktuj się</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
