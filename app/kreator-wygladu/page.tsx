import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Eye, History, MoonStar, Palette } from "lucide-react"
import { BookingLink } from "@/components/booking-link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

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

const wcagCriteria = [
  { id: "1.1.1, 1.3.1", text: "opisy grafik i etykiety pól formularzy" },
  { id: "1.4.1", text: "kolor nie jest jedynym nośnikiem informacji" },
  { id: "1.4.3", text: "kontrast tekstu co najmniej 4,5:1" },
  { id: "2.1.1, 2.4.7", text: "obsługa klawiaturą i widoczne zaznaczenie" },
  { id: "2.1.4", text: "skrót klawiszowy „/” można wyłączyć" },
  { id: "2.5.7, 2.5.8", text: "graf powiązań bez przeciągania, odpowiednio duże przyciski" },
  { id: "3.1.1, 3.1.2", text: "oznaczony język strony i obcojęzycznych tytułów" },
]

export default function KreatorWygladuPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <div className="container mx-auto max-w-5xl px-4 py-12">
          <div className="mb-12 text-center">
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

          <section id="dostepnosc" className="mb-16 scroll-mt-24">
            <h2 className="mb-4 text-3xl font-bold text-balance">Dostępność: WCAG 2.2 AA</h2>
            <p className="mb-6 text-lg text-muted-foreground text-pretty">
              Domyślny, zielony wygląd BPP projektujemy według WCAG 2.2 na poziomie AA. Oto co i jak w nim sprawdzamy.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Kryteria, które sprawdziliśmy</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {wcagCriteria.map((c) => (
                      <li key={c.id}>
                        <strong className="text-foreground">{c.id}</strong> {c.text}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Jak to sprawdzamy</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground text-pretty">
                  <p>
                    <strong className="text-foreground">Automat przy każdej zmianie.</strong> Program axe-core sprawdza
                    reguły WCAG 2.0, 2.1 i 2.2 (A i AA) na stronie uczelni, stronie autora i grafie powiązań. Jedno
                    naruszenie wystarczy, żeby zmiana nie przeszła testów.
                  </p>
                  <p>
                    <strong className="text-foreground">Pomiar z 25 grudnia 2026 (wersja 202612.1436).</strong> Bez
                    naruszeń także: strona jednostki, przegląd lat, logowanie i „Ułatwienia dostępu”.
                  </p>
                  <p>
                    <strong className="text-foreground">Co jeszcze przed nami.</strong> Na części stron, m.in. na listach
                    źródeł i jednostek oraz w formularzu wyszukiwania, automat wskazuje jeszcze braki, głównie
                    w kontraście drobnych napisów. Automat nie wykrywa wszystkiego, a pełnego audytu z raportem
                    zgodności system jeszcze nie przeszedł.
                  </p>
                </CardContent>
              </Card>
            </div>
            <p className="mt-6 text-muted-foreground text-pretty">
              Każdy odwiedzający ma też panel <strong className="text-foreground">„Ułatwienia dostępu”</strong>: wysoki
              kontrast, tekst powiększony do 150%, większe odstępy, czytelna czcionka, podkreślone linki i wyłączenie
              animacji. We własnym motywie kreator nie pozwoli zapisać kolorów o kontraście niższym niż 4,5:1.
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
