import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Zakladki } from "@/components/zakladki"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Mail, ExternalLink, MessageCircle, Star, Users } from "lucide-react"

export const metadata: Metadata = withSeo("/wsparcie", {
  title: "Wsparcie - Bibliografia Publikacji Pracowników",
  description: "Wsparcie techniczne dla użytkowników systemu BPP — portal pomocy, kontakt z zespołem i umówienie rozmowy.",
})

export default function SupportPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <div className="container pb-24">
          <div className="pas">
            <h1>Wsparcie techniczne</h1>
            <p>
              Klientom ze stałą opieką zapewniamy wsparcie techniczne w uzgodnionym zakresie. Użytkownikom wersji
              open source pomagają dokumentacja i społeczność. Baza wiedzy jest otwarta dla wszystkich.
            </p>
          </div>
          <Zakladki />

          <section id="baza-wiedzy" className="uklad mb-20">
            <div>
              <h2>Baza wiedzy i dokumentacja</h2>
              <p>Otwarte dla każdego: bez logowania, bez umowy i bez opłat.</p>
            </div>
            <ul className="spis">
              {[
                ["Baza wiedzy", "https://support.iplweb.pl/support/solutions", "Krótkie artykuły z odpowiedziami na pytania z uczelni: PBN, POL-on i liczba N, punktacja, autorzy, zgłoszenia."],
                ["Dokumentacja BPP", "https://iplweb.github.io/bpp/", "Instrukcje dla użytkownika, redaktora i administratora, krok po kroku, ze zrzutami ekranu."],
                ["Dokumentacja wdrożenia", "https://iplweb.github.io/bpp-deploy/", "Dla działu IT: instalacja, aktualizacje, kopie zapasowe, logowanie kontem instytucji."],
              ].map(([nazwa, href, opis]) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="odsylacz text-xl">
                    {nazwa}
                  </a>
                  <p>{opis}</p>
                </li>
              ))}
            </ul>
          </section>

          <div id="kanaly" className="mb-16">
            <h2 className="mb-8">Kanały wsparcia</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-6 w-6 text-primary" />
                    <Badge variant="outline">Obecni klienci</Badge>
                  </div>
                  <CardTitle className="text-2xl">Wsparcie komercyjne</CardTitle>
                  <CardDescription className="text-lg">
                    Priorytetowe wsparcie dla klientów komercyjnych
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Link
                    href="mailto:support@iplweb.pl" className="flex items-center gap-3 p-3 bg-muted/30 hover:bg-muted/50"
                  >
                    <Mail className="h-6 w-6 text-primary" />
                    <div>
                      <div className="font-semibold">E-mail support</div>
                      <div className="text-sm text-primary">support@iplweb.pl</div>
                    </div>
                  </Link>

                  <Link
                    href="https://support.iplweb.pl/"
                    target="_blank"
                    rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-muted/30 hover:bg-muted/50"
                  >
                    <ExternalLink className="h-6 w-6 text-primary" />
                    <div>
                      <div className="font-semibold">Portal wsparcia</div>
                      <div className="text-sm text-primary hover:underline">support.iplweb.pl</div>
                    </div>
                  </Link>

                  <div className="mt-4 p-4 bg-primary/5">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="h-5 w-5 text-primary" />
                      <span className="font-medium">Priorytetowe wsparcie</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Czas reakcji zależny od zakresu opieki, bezpośredni kontakt z autorem oprogramowania i cena bez pośredników i rozbudowanego działu marketingu
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <MessageCircle className="h-6 w-6 text-primary" />
                    <Badge variant="outline">Przyszli klienci</Badge>
                  </div>
                  <CardTitle className="text-2xl">Wsparcie społeczności</CardTitle>
                  <CardDescription className="text-lg">
                    Wsparcie dla użytkowników wersji open source
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Link
                    href="https://github.com/iplweb/bpp/discussions"
                    target="_blank"
                    rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-muted/30 hover:bg-muted/50"
                  >
                    <MessageCircle className="h-6 w-6 text-primary" />
                    <div>
                      <div className="font-semibold">Zadaj pytanie</div>
                      <div className="text-sm text-primary hover:underline">GitHub Discussions</div>
                    </div>
                  </Link>

                  <Link
                    href="https://github.com/iplweb/bpp/issues/new"
                    target="_blank"
                    rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-muted/30 hover:bg-muted/50"
                  >
                    <ExternalLink className="h-6 w-6 text-primary" />
                    <div>
                      <div className="font-semibold">Zgłoś issue</div>
                      <div className="text-sm text-primary hover:underline">GitHub Issues</div>
                    </div>
                  </Link>

                  <Link
                    href="https://iplweb.github.io/bpp/"
                    target="_blank"
                    rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-muted/30 hover:bg-muted/50"
                  >
                    <ExternalLink className="h-6 w-6 text-primary" />
                    <div>
                      <div className="font-semibold">Dokumentacja</div>
                      <div className="text-sm text-primary hover:underline">iplweb.github.io/bpp</div>
                    </div>
                  </Link>

                  <Link
                    href="https://iplweb.github.io/bpp-deploy/"
                    target="_blank"
                    rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-muted/30 hover:bg-muted/50"
                  >
                    <ExternalLink className="h-6 w-6 text-primary" />
                    <div>
                      <div className="font-semibold">Dokumentacja wdrożenia</div>
                      <div className="text-sm text-primary hover:underline">iplweb.github.io/bpp-deploy</div>
                    </div>
                  </Link>

                  <div className="mt-4 p-4 bg-muted/5">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="h-5 w-5 text-primary" />
                      <span className="font-medium">Wsparcie społeczności</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Pomoc od społeczności, dokumentacja, otwarty kod źródłowy
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div id="dlaczego" className="mb-16">
            <h2 className="mb-8">Dlaczego warto skorzystać z naszego wsparcia?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Uzgodniony zakres</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Czas reakcji zależy od zakresu opieki. Zgłoszenia klientów ze stałą opieką mają pierwszeństwo.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Profesjonalna pomoc</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    BPP rozwijam i utrzymuję od 2004 roku — pomoc dostajecie bezpośrednio od autora systemu.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Skuteczne rozwiązania</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Nie tylko rozwiązujemy problemy, ale też pokazujemy dobre praktyki.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Wygodny kontakt</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Odpowiadamy w zgłoszeniu, e-mailem albo na umówionym spotkaniu online.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="pasmo">
            <h2 className="mb-4">Potrzebujesz pomocy?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl">
              Masz stałą opiekę? Napisz do nas lub zgłoś sprawę w portalu wsparcia. Dopiero się zastanawiasz? Napisz,
              a ustalimy, jaki zakres ma sens.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <Link href="mailto:support@iplweb.pl">
                  <Mail className="mr-2 h-5 w-5" />
                  Napisz do nas
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="https://support.iplweb.pl/" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-5 w-5" />
                  Portal wsparcia
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}