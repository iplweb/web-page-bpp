import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Zakladki } from "@/components/zakladki"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ExternalLink } from "lucide-react"

export const metadata: Metadata = withSeo("/dane-z-pbn", {
  title: "Pobierz dane z PBN i POL-on - Bibliografia Publikacji Pracowników",
  description: "Jak połączyć BPP z Polską Bibliografią Naukową i pobrać z niej publikacje, autorów, źródła i oświadczenia, a z POL-on pracowników, dyscypliny i strukturę uczelni.",
})

export default function PbnDataPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <div className="container pb-24">
          <div className="pas">
            <h1>Pobierz dane z PBN i POL-on</h1>
            <p>
              BPP wciąga dorobek uczelni z Polskiej Bibliografii Naukowej. Najpierw połącz oba systemy, potem wybierz, co i jak pobrać.
              Dane o pracownikach i dyscyplinach pobierzesz z POL-on.
            </p>
          </div>
          <Zakladki />

          <div id="pbn" className="mb-16">
            <h2 className="mb-6">1. Połącz BPP z PBN</h2>
            <p className="text-muted-foreground mb-6 max-w-3xl">
              Potrzebujesz konta w PBN z uprawnieniami Importera Publikacji oraz aplikacji założonej przez Menedżera
              Aplikacji. Jej nazwę i token wpisujesz w BPP — w kreatorze pierwszego uruchomienia albo później,
              w ustawieniach uczelni. Na koniec autoryzuj się z menu <strong>PBN → autoryzuj PBN API</strong>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Konfiguracja po stronie PBN</CardTitle>
                  <CardDescription>Jak uzyskać token aplikacji w systemie PBN</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="bg-transparent">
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

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Konfiguracja po stronie BPP</CardTitle>
                  <CardDescription>Jak skonfigurować integrację w systemie BPP</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="bg-transparent">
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

          <div id="pbn-dane" className="mb-16">
            <h2 className="mb-2">2. Pobierz dane</h2>
            <p className="text-muted-foreground mb-6">Oba polecenia są w menu PBN na stronie głównej BPP.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="h-full">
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
                  <Button asChild variant="outline" className="bg-transparent">
                    <Link href="https://iplweb.github.io/bpp/redaktor/pbn-wysylka-i-synchronizacja/#import-z-pbn" target="_blank" rel="noopener noreferrer">
                      Dokumentacja <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
              <Card className="h-full">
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
                  <Button asChild variant="outline" className="bg-transparent">
                    <Link href="https://iplweb.github.io/bpp/redaktor/pbn-wysylka-i-synchronizacja/#pobieranie-danych-z-pbn" target="_blank" rel="noopener noreferrer">
                      Dokumentacja <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <section id="polon" className="uklad mb-16 border-t border-border pt-16">
            <div>
              <h2>Pobierz dane z POL-on</h2>
              <p>
                BPP łączy się z API systemu POL-on 2. Danych pracowników nie trzeba przepisywać ani przenosić w arkuszach.
              </p>
            </div>
            <div>
              <h3>Co BPP bierze z POL-on</h3>
              <ul className="kwadraty mt-2">
                <li>dyscypliny pracowników z udziałami i zaliczenie do liczby N,</li>
                <li>ORCID, tytuły, zatrudnienie i wymiar etatu,</li>
                <li>nieobecności w kolejnych latach,</li>
                <li>strukturę uczelni, zestawioną z jednostkami w BPP,</li>
                <li>projekty, patenty i osiągnięcia artystyczne, na razie tylko do podglądu.</li>
              </ul>
              <h3 className="mt-8">Jak to połączyć</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-6">
                <li>
                  Administrator uczelni w POL-on nadaje Twojemu kontu role podglądu, a Ty włączasz na nim logowanie
                  dwuskładnikowe.
                </li>
                <li>
                  W BPP wybierz <strong>integracje → połączenie i pobieranie danych</strong> i zaloguj się swoim kontem
                  POL-on.
                </li>
                <li>
                  Pobierz dane i uruchom import dyscyplin, autorów albo nieobecności. Najpierw zobaczysz podgląd zmian,
                  a zapisany import można cofnąć.
                </li>
              </ol>
              <p className="mt-5">Bez dostępu do API te same dyscypliny i nieobecności wczytasz z pliku XLSX z POL-on.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild variant="outline">
                  <Link href="https://iplweb.github.io/bpp/administrator/integracja-polon-api/" target="_blank" rel="noopener noreferrer">
                    Integracja z API POL-on <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="https://iplweb.github.io/bpp/redaktor/import-polon-liczba-n/" target="_blank" rel="noopener noreferrer">
                    Import z pliku i liczba N <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </section>

          <div id="pojedyncze" className="pasmo">
            <h2 className="mb-4">Pojedyncze prace</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl">
              Jedną publikację dodasz importerem — po adresie lub identyfikatorze z PBN, po DOI albo z pliku BibTeX.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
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
