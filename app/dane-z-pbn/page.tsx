import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ExternalLink } from "lucide-react"

export const metadata: Metadata = withSeo("/dane-z-pbn", {
  title: "Pobierz dane z PBN - Bibliografia Publikacji Pracowników",
  description: "Jak połączyć BPP z Polską Bibliografią Naukową i pobrać z niej publikacje, autorów, źródła i oświadczenia.",
})

export default function PbnDataPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="mb-12 text-center">
            <Badge variant="secondary" className="mb-4">
              Pobierz
            </Badge>
            <h1 className="text-4xl font-bold mb-6">Pobierz dane z PBN</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              BPP wciąga dorobek uczelni z Polskiej Bibliografii Naukowej. Najpierw połącz oba systemy, potem wybierz, co i jak pobrać.
            </p>
          </div>

          <div className="mb-16 bg-blue-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-center">1. Połącz BPP z PBN</h2>
            <p className="text-muted-foreground mb-6 text-center max-w-3xl mx-auto">
              Potrzebujesz konta w PBN z uprawnieniami Importera Publikacji oraz aplikacji założonej przez Menedżera
              Aplikacji. Jej nazwę i token wpisujesz w BPP — w kreatorze pierwszego uruchomienia albo później,
              w ustawieniach uczelni. Na koniec autoryzuj się z menu <strong>PBN → autoryzuj PBN API</strong>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-stagger">
              <Card className="card-hover">
                <CardHeader>
                  <CardTitle className="text-lg">Konfiguracja po stronie PBN</CardTitle>
                  <CardDescription>Jak uzyskać token aplikacji w systemie PBN</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link
                      href="https://pbn.nauka.gov.pl/centrum-pomocy/baza-wiedzy/uzyskanie-integracji-z-api-pbn/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Baza wiedzy PBN <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="card-hover">
                <CardHeader>
                  <CardTitle className="text-lg">Konfiguracja po stronie BPP</CardTitle>
                  <CardDescription>Jak skonfigurować integrację w systemie BPP</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link
                      href="https://iplweb.github.io/bpp/administrator/konfiguracja-pbn/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Dokumentacja BPP <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-2 text-center">2. Pobierz dane</h2>
            <p className="text-muted-foreground mb-6 text-center">Oba polecenia są w menu PBN na stronie głównej BPP.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-stagger">
              <Card className="h-full card-hover">
                <CardHeader>
                  <CardTitle className="text-xl">Import z PBN</CardTitle>
                  <CardDescription>Tworzy w BPP rekordy na podstawie PBN — na start nowej instalacji.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="mb-6 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                    <li>dodaje prace, autorów, źródła, wydawców i oświadczenia,</li>
                    <li>dodaje tylko to, czego w BPP jeszcze nie ma — istniejących rekordów nie nadpisuje,</li>
                    <li>zestawy do wyboru: „Wszystko”, „Aktualizacja”, „Tylko źródła”,</li>
                    <li>praca niepowiązana z rekordem w BPP zostanie dodana jako nowa, więc na bieżącej bazie może powstać duplikat.</li>
                  </ul>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link href="https://iplweb.github.io/bpp/redaktor/pbn-wysylka-i-synchronizacja/#import-z-pbn" target="_blank" rel="noopener noreferrer">
                      Dokumentacja <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
              <Card className="h-full card-hover">
                <CardHeader>
                  <CardTitle className="text-xl">Pobieranie danych z PBN</CardTitle>
                  <CardDescription>Odświeża w BPP lokalną kopię danych PBN — na co dzień, przed porównaniem baz.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="mb-6 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                    <li>pobiera publikacje i oświadczenia instytucji, osoby oraz źródła,</li>
                    <li>nie zmienia rekordów BPP — tylko kopię danych PBN,</li>
                    <li>komparatory pokażą potem, czego brakuje po której stronie i gdzie dane się różnią.</li>
                  </ul>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link href="https://iplweb.github.io/bpp/redaktor/pbn-wysylka-i-synchronizacja/#pobieranie-danych-z-pbn" target="_blank" rel="noopener noreferrer">
                      Dokumentacja <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="bg-muted/50 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Pojedyncze prace</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Jedną publikację dodasz importerem — po adresie lub identyfikatorze z PBN, po DOI albo z pliku BibTeX.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link href="https://iplweb.github.io/bpp/redaktor/importer-publikacji/" target="_blank" rel="noopener noreferrer">
                      Importer publikacji <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/kontakt">Potrzebujesz pomocy?</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
