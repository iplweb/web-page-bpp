import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Eye, History, MoonStar, Palette } from "lucide-react"
import { BookingLink } from "@/components/booking-link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = withSeo("/kreator-wygladu", {
  title: "Kreator wyglądu - Bibliografia Publikacji Pracowników",
  description:
    "Kreator wyglądu BPP: kolory, czcionki, logo i tryb ciemny dopasowane do uczelni, z podglądem na żywo i bez programisty.",
})

const points = [
  {
    icon: Palette,
    title: "W barwach uczelni",
    description:
      "Kolory, czcionki, logo, ikony menu, kształt przycisków, kafle, stopka i grafika w tle. Na start 12 gotowych motywów.",
  },
  {
    icon: Eye,
    title: "Podgląd na żywo",
    description:
      "Każdą zmianę widać od razu na prawdziwych stronach Twojej bazy: na komputerze, tablecie i telefonie, oczami gościa i redaktora.",
  },
  {
    icon: MoonStar,
    title: "Czytelnie i po ciemku",
    description:
      "Kreator odrzuca zbyt jasne kolory i podpowiada odcień zgodny z WCAG. Tryb ciemny odwiedzający włącza sam, jednym kliknięciem.",
  },
  {
    icon: History,
    title: "Bez ryzyka",
    description:
      "Nowy wygląd można najpierw przymierzyć tylko dla siebie, a historia zmian pozwala wrócić do poprzedniej wersji.",
  },
]

const themes = [
  { src: "/images/kreator-wygladu/granatowo-zloty.webp", label: "Uczelniany granatowo-złoty" },
  { src: "/images/kreator-wygladu/minimalistyczny.webp", label: "Nowoczesny minimalistyczny" },
  { src: "/images/kreator-wygladu/przyrodniczy.webp", label: "Przyrodniczy" },
  { src: "/images/kreator-wygladu/ciemny.webp", label: "Tryb ciemny" },
]

export default function KreatorWygladuPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <div className="container mx-auto max-w-5xl px-4 py-12">
          <div className="mb-12 text-center">
            <Badge variant="secondary" className="mb-4">
              nowość
            </Badge>
            <h1 className="mb-6 text-4xl font-bold text-balance">Kreator wyglądu</h1>
            <p className="mx-auto max-w-3xl text-xl text-muted-foreground text-pretty">
              Ta sama bibliografia, a wygląda jak Twoja uczelnia. Dopasuj BPP do swoich potrzeb samodzielnie, w
              przeglądarce, bez programisty i bez czekania na aktualizację.
            </p>
          </div>

          <figure className="mb-16">
            <Image
              src="/images/kreator-wygladu/kreator.webp"
              alt="Kreator wyglądu: panel ustawień po lewej, podglądy stron po prawej"
              width={1600}
              height={1000}
              sizes="(max-width: 1024px) 100vw, 992px"
              className="h-auto w-full rounded-lg border shadow-sm"
            />
            <figcaption className="mt-3 text-center text-sm text-muted-foreground">
              Po lewej ustawienia, po prawej podgląd prawdziwych stron
            </figcaption>
          </figure>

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

          <section className="mb-16">
            <h2 className="mb-6 text-center text-3xl font-bold text-balance">Jeden system, wiele twarzy</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {themes.map((theme) => (
                <figure key={theme.src}>
                  <Image
                    src={theme.src}
                    alt={`Strona główna BPP: ${theme.label}`}
                    width={1600}
                    height={1000}
                    sizes="(max-width: 768px) 100vw, 490px"
                    className="h-auto w-full rounded-lg border shadow-sm"
                  />
                  <figcaption className="mt-2 text-center text-sm font-medium">{theme.label}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="mb-12 grid items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="mb-3 text-3xl font-bold text-balance">Na telefonie też</h2>
              <p className="text-lg text-muted-foreground text-pretty">
                Motyw działa na każdym ekranie. Wygląd telefonu sprawdzisz w kreatorze, zanim zobaczy go ktokolwiek
                inny.
              </p>
            </div>
            <Image
              src="/images/kreator-wygladu/telefon.webp"
              alt="BPP na telefonie w motywie przyrodniczym"
              width={780}
              height={1688}
              sizes="280px"
              className="mx-auto h-auto w-full max-w-[280px] rounded-2xl border shadow-sm"
            />
          </section>

          <section id="jak-to-dziala" className="mb-16 scroll-mt-24 rounded-lg bg-muted/40 p-6 sm:p-8">
            <h2 className="mb-3 text-2xl font-bold text-balance">Jak to działa</h2>
            <p className="mb-3 text-muted-foreground text-pretty">
              Kreator korzysta z technologii <strong className="text-foreground">Sass</strong> (kompilator dart-sass).
              Motyw powstaje z tych samych arkuszy stylów, z których budowany jest standardowy wygląd BPP — zmieniają
              się tylko ustawienia: kolory, czcionki, kształty.
            </p>
            <p className="mb-3 text-muted-foreground text-pretty">
              Podgląd kompiluje przeglądarka administratora, na bieżąco. Po kliknięciu „Zastosuj” serwer BPP tworzy z
              tych samych plików zwykły plik CSS w osobnym, odizolowanym kontenerze (Node.js) i od tej chwili serwuje
              go odwiedzającym. Podgląd i wynik są identyczne.
            </p>
            <p className="text-muted-foreground text-pretty">
              Kontrast kolorów kreator sprawdza według WCAG AA (4,5:1). Czcionki z internetu domyślnie ładowane są z
              Bunny Fonts — europejskiej kopii Google Fonts, która nie zbiera danych odwiedzających.
            </p>
          </section>

          <p className="mb-6 text-center text-sm text-muted-foreground">
            Zrzuty z bazy demonstracyjnej, dane są fikcyjne.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <BookingLink>Umów rozmowę</BookingLink>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/cennik">Jaki masz budżet na BPP?</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
