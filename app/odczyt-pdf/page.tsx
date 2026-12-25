import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { FileUp, Inbox, ScanText, ShieldCheck } from "lucide-react"
import { BookingLink } from "@/components/booking-link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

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
      "Tytuł, autorów z afiliacjami, DOI, czasopismo, streszczenie i słowa kluczowe. Gdy w pliku jest DOI, brakujące dane uzupełni z Crossref i PBN.",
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
      "Odczyt odbywa się na Waszym serwerze. Plik PDF nie jest wysyłany do żadnej zewnętrznej usługi — do Crossref i PBN trafia tylko odczytany numer DOI.",
  },
]

const editorShots = [
  {
    src: "/images/odczyt-pdf/importer.webp",
    width: 1600,
    height: 1067,
    alt: "Importer publikacji: kafelki źródeł danych, wśród nich „Plik PDF”",
    caption: "Upuść plik w dowolnym miejscu okna albo wybierz kafelek „Plik PDF”.",
  },
  {
    src: "/images/odczyt-pdf/importer-autorzy.webp",
    width: 1600,
    height: 1313,
    alt: "Importer publikacji, krok „Autorzy”: trzej autorzy z pliku dopasowani do osób w bazie, z jednostkami",
    caption: "Autorzy odczytani z pliku od razu dopasowani do osób w bazie, z jednostką i dyscypliną.",
  },
]

const authorShots = [
  {
    src: "/images/odczyt-pdf/zgloszenie-start.webp",
    width: 1600,
    height: 733,
    alt: "Formularz „Zgłoś publikację”: pytanie „Masz plik PDF pracy?” i przycisk „Wskaż plik PDF”",
    caption: "Autor zaczyna zgłoszenie od pliku. Bez pliku wypełni formularz ręcznie.",
  },
  {
    src: "/images/odczyt-pdf/zgloszenie-dane.webp",
    width: 1600,
    height: 590,
    alt: "Zgłoszenie po odczytaniu pliku: tytuł, rok i autorzy pracy, rozpoznani w bazie BPP",
    caption: "Po chwili widzi tytuł, rok i autorów. Sprawdza je i poprawia, jeśli trzeba.",
  },
]

function Shots({ shots }: { shots: typeof editorShots }) {
  return (
    <div className="space-y-8">
      {shots.map((shot) => (
        <figure key={shot.src}>
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="(max-width: 1024px) 100vw, 992px"
            className="h-auto w-full rounded-lg border shadow-sm"
          />
          <figcaption className="mt-3 text-center text-sm text-muted-foreground">{shot.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}

export default function OdczytPdfPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container mx-auto max-w-5xl px-4 py-12">
          <div className="mb-12 text-center">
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

          <section id="przyklad" className="mb-16 scroll-mt-24">
            <h2 className="mb-4 text-3xl font-bold text-balance">Od pliku do rekordu</h2>
            <div className="grid items-center gap-8 md:grid-cols-2">
              <p className="text-lg text-muted-foreground text-pretty">
                Tak wygląda pierwsza strona przykładowego artykułu. Nie ma w nim numeru DOI, więc tytuł, rok
                i autorów BPP odczytał z samego pliku.
              </p>
              <Image
                src="/images/odczyt-pdf/plik.webp"
                alt="Pierwsza strona przykładowego artykułu w PDF: tytuł, trzech autorów z afiliacjami, streszczenie i słowa kluczowe"
                width={1075}
                height={1021}
                sizes="(max-width: 768px) 100vw, 480px"
                className="h-auto w-full rounded-lg border shadow-sm"
              />
            </div>

            <h3 className="mb-4 mt-12 text-2xl font-bold">Redaktor: importer publikacji</h3>
            <Shots shots={editorShots} />

            <h3 className="mb-4 mt-12 text-2xl font-bold">Autor: „Zgłoś publikację”</h3>
            <Shots shots={authorShots} />

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Zrzuty z bazy demonstracyjnej. Artykuł i osoby są zmyślone.
            </p>
          </section>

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
            <p className="mb-4 text-lg text-muted-foreground text-pretty">
              Funkcja jest opcjonalna — włącza ją administrator. Potrzebuje dodatkowo ok. 5 GB pamięci RAM i 4 GB miejsca
              na dysku.
            </p>
            <p className="text-sm">
              <Link href="/wymagania" className="font-medium text-primary hover:underline">
                Wymagania systemowe →
              </Link>
            </p>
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
