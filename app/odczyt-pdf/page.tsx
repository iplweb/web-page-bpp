import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import { FileUp, Inbox, ScanText, ShieldCheck } from "lucide-react"
import { BookingLink } from "@/components/booking-link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WymaganiaSerwera } from "@/components/wymagania-serwera"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = withSeo("/odczyt-pdf", {
  title: "Import publikacji z pliku PDF - Bibliografia Publikacji Pracowników",
  description:
    "Przeciągnij plik PDF z pracą, a BPP sam odczyta tytuł, autorów z afiliacjami, DOI, czasopismo, streszczenie i słowa kluczowe. Technologia GROBID, działa na serwerze uczelni.",
})

const points = [
  {
    icon: FileUp,
    title: "Przeciągnij i gotowe",
    description:
      "Autor przeciąga plik PDF z pracą na stronę i zatwierdza. Nie trzeba niczego przepisywać ręcznie.",
  },
  {
    icon: ScanText,
    title: "Co system odczyta",
    description:
      "Tytuł, autorów z afiliacjami, DOI, czasopismo, streszczenie i słowa kluczowe. Gdy w pliku jest DOI, brakujące dane uzupełni z CrossRef i PBN.",
  },
  {
    icon: Inbox,
    title: "Gdzie to działa",
    description:
      "W importerze publikacji (plik można upuścić w dowolnym miejscu strony) oraz w formularzu „Zgłoś publikację”, gdzie PDF dołącza się do zgłoszenia.",
  },
  {
    icon: ShieldCheck,
    title: "Plik zostaje na serwerze uczelni",
    description:
      "Odczyt odbywa się na Waszym serwerze. Plik PDF nie jest wysyłany do żadnej zewnętrznej usługi — do CrossRef trafia tylko odczytany numer DOI.",
  },
]

export default function OdczytPdfPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container mx-auto max-w-5xl px-4 py-12">
          <div className="mb-12 text-center">
            <Badge variant="secondary" className="mb-4">
              nowość
            </Badge>
            <h1 className="mb-6 text-4xl font-bold text-balance">Import publikacji z pliku PDF</h1>
            <p className="mx-auto max-w-3xl text-xl text-muted-foreground text-pretty">
              Przeciągnij plik — dane pracy wpiszą się same.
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

          <section id="technologia" className="mb-16 scroll-mt-24">
            <h2 className="mb-4 text-3xl font-bold text-balance">Technologia</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              <strong className="text-foreground">GROBID</strong> — otwarte oprogramowanie (licencja Apache 2.0), które
              rozpoznaje budowę artykułów naukowych za pomocą uczenia maszynowego. Działa jako osobna usługa obok BPP, na
              tym samym serwerze.
            </p>
          </section>

          <section id="wymagania" className="mb-16 scroll-mt-24">
            <h2 className="mb-4 text-3xl font-bold text-balance">Dodatkowe wymagania</h2>
            <p className="mb-6 text-lg text-muted-foreground text-pretty">
              Funkcja jest opcjonalna — włącza ją administrator. Potrzebuje dodatkowo ok. 4 GB pamięci RAM i 1 GB miejsca
              na dysku, niezależnie od liczby odczytywanych plików.
            </p>
            <Card>
              <CardHeader>
                <CardTitle>Wymagania serwera z odczytem PDF</CardTitle>
              </CardHeader>
              <CardContent>
                <WymaganiaSerwera zaznaczone={["grobid"]} />
              </CardContent>
            </Card>
          </section>

          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <BookingLink>Umów rozmowę</BookingLink>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
