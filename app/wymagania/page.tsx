import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import Link from "next/link"
import { Monitor, Server, Container } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WymaganiaSerwera } from "@/components/wymagania-serwera"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = withSeo("/wymagania", {
  title: "Wymagania systemowe - Bibliografia Publikacji Pracowników",
  description:
    "Wymagania systemowe BPP: procesor, pamięć RAM i dysk z kalkulatorem, system operacyjny (zalecany Ubuntu GNU/Linux, Windows na życzenie, macOS do testów), przeglądarka.",
})

export default function WymaganiaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container mx-auto max-w-4xl px-4 py-12">
          <h1 className="mb-4 text-center text-4xl font-bold text-balance">Wymagania systemowe</h1>
          <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-muted-foreground text-pretty">
            Wybierz wielkość bazy, ilość plików i funkcje dodatkowe — wymagania serwera przeliczą się same. Gotowy opis skopiujesz jednym przyciskiem.
          </p>

          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <Container className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>System operacyjny</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>
                  Na serwer zalecamy <strong className="text-foreground">Ubuntu GNU/Linux</strong> (64-bit).
                </p>
                <p>
                  BPP działa w kontenerach <strong className="text-foreground">Docker</strong>, więc uruchomisz je
                  także na innych dystrybucjach Linuksa. Windows — jeśli jest to konieczne, wdrożymy BPP także na nim,
                  ale wdrożenie i utrzymanie są wtedy droższe. macOS nadaje się do testów i demonstracji.
                  Instrukcje dla każdego systemu są na stronie{" "}
                  <Link href="/zrodla" className="font-medium text-primary hover:underline">
                    Pobierz BPP
                  </Link>
                  .
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Server className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>Serwer</CardTitle>
              </CardHeader>
              <CardContent>
                <WymaganiaSerwera />
              </CardContent>
            </Card>


            <Card>
              <CardHeader>
                <Monitor className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>Użytkownicy</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><span aria-hidden="true">• </span>Dostęp przez przeglądarkę WWW — bez instalowania czegokolwiek na komputerach</li>
                  <li><span aria-hidden="true">• </span>Wszystkie nowoczesne przeglądarki</li>
                  <li><span aria-hidden="true">• </span>Telefony i tablety z systemem iOS i Android</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
