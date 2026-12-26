import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import Link from "next/link"
import { BookingLink } from "@/components/booking-link"
import { Footer } from "@/components/footer"
import { Galeria, type Zrzut } from "@/components/galeria"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Zakladki } from "@/components/zakladki"

export const metadata: Metadata = withSeo("/rozmowa-z-baza", {
  title: "Rozmowa z bazą (AI) - Bibliografia Publikacji Pracowników",
  description:
    "Czat z bibliografią uczelni: pytasz po polsku, BPP dopytuje, o którą osobę chodzi, pokazuje prace i pozwala zawężać wynik kolejnymi wiadomościami. Dane, koszty i limity.",
})

const ROZMOWA: Zrzut[] = [
  {
    id: "dialog",
    nazwa: "Cała rozmowa",
    pytanie: "ile prac miał każdy wydział w latach 2021–2024",
    opis: "Po lewej Twoje rozmowy, po prawej dialog. „A impactu ile mieli?” wystarczy: BPP pamięta wydziały i lata z poprzedniego pytania i otwiera gotową tabelę.",
    src: "/images/rozmowa-z-baza/dialog-tabele.webp",
    width: 1600,
    height: 1119,
    alt: "Czat z bazą: po lewej lista rozmów, po prawej trzy pytania o prace, Impact Factor i punkty wydziałów z odpowiedziami BPP",
  },
  {
    id: "najlepsze",
    nazwa: "Pytanie bez jednej odpowiedzi",
    pytanie: "pokaż najlepsze prace",
    opis: "„Najlepsze” może znaczyć różne rzeczy, więc BPP pyta, według czego wybrać. Po wyborze pokazuje prace w tej samej rozmowie.",
    src: "/images/rozmowa-z-baza/dialog-dopytanie.webp",
    width: 1600,
    height: 1119,
    alt: "Czat z bazą: po lewej lista rozmów, po prawej pytanie o najlepsze prace, dopytanie BPP z trzema możliwościami i lista znalezionych prac",
  },
  {
    id: "start",
    nazwa: "Początek rozmowy",
    pytanie: "Od czego zacząć?",
    opis: "Sześć przykładów do kliknięcia i pole na własne pytanie. Po lewej lista wcześniejszych rozmów, do których można wrócić.",
    src: "/images/rozmowa-z-baza/start.webp",
    width: 1600,
    height: 1000,
    alt: "Nowa rozmowa w BPP: przykładowe pytania, lista wcześniejszych rozmów i pole na wiadomość",
  },
  {
    id: "dopytanie",
    nazwa: "BPP dopytuje",
    pytanie: "znajdź prace Kowalskiego",
    opis: "Kowalskich jest kilku, więc BPP nie zgaduje. Pokazuje osoby ze swojej bazy, z jednostką i liczbą prac, i czeka na wybór.",
    src: "/images/rozmowa-z-baza/ktora-osoba.webp",
    width: 1600,
    height: 1000,
    alt: "Pytanie o to, którego Kowalskiego szukać, z listą osób, ich jednostek i liczbą prac",
  },
  {
    id: "wyniki",
    nazwa: "Zawężanie wyniku",
    pytanie: "tylko od 2022",
    opis: "Kolejna wiadomość dokłada warunek do poprzedniego pytania. Widać liczbę prac, najnowsze pozycje i zapytanie, którym BPP szukał.",
    src: "/images/rozmowa-z-baza/wyniki.webp",
    width: 1600,
    height: 1000,
    alt: "Wynik rozmowy: liczba prac od 2022 roku, najnowsze prace, przycisk do pełnej listy i zapytanie",
  },
]

const FAKTY = [
  {
    title: "Dla kogo",
    description:
      "Dla redaktorów i administratorów, w menu „szukaj → czatem z bazą (BETA)”. Dotychczasowe wyszukiwania działają jak dawniej.",
  },
  {
    title: "Tylko odczyt",
    description:
      "Zanim odpowie, model może w kilku krokach dopytać BPP, np. jak w bazie zapisano nazwę czasopisma albo o którego autora chodzi. BPP sprawdza to w bazie i odsyła mu wynik. Czat niczego w bazie nie doda, nie zmieni ani nie usunie.",
  },
  {
    title: "Co trafia do modelu",
    description:
      "Wiadomości z rozmowy, ułożone zapytania, liczba wyników, opis budowy bazy i odpowiedzi BPP na dopytania modelu: pasujące nazwy, np. czasopism lub jednostek, i numer wskazanej osoby w bazie. Login, znalezione prace i lista osób do wyboru nie są wysyłane.",
  },
  {
    title: "Model do wyboru",
    description:
      "Domyślnie Mistral z Francji, na serwerze w Unii Europejskiej. Uczelnia może wskazać inny, także działający na własnym serwerze.",
  },
  {
    title: "Koszty pod kontrolą",
    description:
      "Trzy limity: dzienny na osobę, dzienny i miesięczny dla uczelni. Koszt każdej odpowiedzi widzi superużytkownik.",
  },
  {
    title: "Rozmowy do przejrzenia",
    description:
      "Superużytkownik widzi wszystkie rozmowy i może znaleźć te, które poszły źle. Użytkownik wie o tym, zanim zacznie, i sam może zgłosić złą odpowiedź.",
  },
]

export default function RozmowaZBazaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container pb-24">
          <div className="pas">
            <h1>Rozmowa z bazą (AI)</h1>
            <p>
              Pytasz o dorobek uczelni zwykłymi zdaniami. BPP dopytuje, gdy czegoś nie wie, i pokazuje prace ze swojej
              bazy. Funkcja w wersji beta.
            </p>
          </div>

          <Zakladki />

          <section id="przebieg" className="mb-24">
            <h2>Jak wygląda rozmowa</h2>
            <p className="mb-10">Zrzuty z bazy demonstracyjnej; osoby i prace są zmyślone.</p>
            <Galeria zrzuty={ROZMOWA} etykieta="Kolejne kroki rozmowy" />
          </section>

          <section id="pytania" className="pasmo">
            <div className="uklad">
              <div>
                <h2>O co zapytać</h2>
                <p>Po odpowiedzi możesz pisać dalej, bez powtarzania całego pytania.</p>
              </div>
              <ul className="kwadraty text-lg">
                <li>„znajdź prace Kowalskiego”, potem „tylko od 2022”, potem „a po angielsku?”</li>
                <li>„publikacje z 2024 roku bez DOI”</li>
                <li>„autorzy bez ORCID, którzy opublikowali coś w 2024 roku”</li>
                <li>„najczęściej cytowani autorzy od 2022 roku”: BPP otworzy ranking</li>
                <li>„ile prac miał każdy wydział w latach 2021–2024”: BPP otworzy tabelę krzyżową</li>
              </ul>
            </div>
          </section>

          <section id="wyniki-rozmowy" className="uklad mb-24">
            <div>
              <h2>Wynik, który da się sprawdzić</h2>
            </div>
            <ul className="kwadraty text-lg">
              <li>Liczby, prace i osoby pochodzą z BPP, nie od modelu.</li>
              <li>„Jak szukano” pokazuje użyte zapytanie. Model może źle zrozumieć pytanie, więc warto tam zajrzeć.</li>
              <li>Pełną listę otworzysz jednym kliknięciem i pobierzesz do pliku.</li>
              <li>
                <Link href="/wyszukiwanie-ai" className="odsylacz">
                  Wolisz jedno pytanie bez rozmowy? Zobacz wyszukiwanie AI
                </Link>
              </li>
            </ul>
          </section>

          <section id="dane-i-koszty" className="mb-16">
            <h2 className="mb-6">Dostęp, dane i koszty</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {FAKTY.map((fakt) => (
                <Card key={fakt.title}>
                  <CardHeader>
                    <CardTitle>{fakt.title}</CardTitle>
                    <CardDescription>{fakt.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
            <p className="mt-6">
              <a
                href="https://iplweb.github.io/bpp/redaktor/rozmowa-z-baza-ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="odsylacz"
              >
                Instrukcja w dokumentacji BPP
              </a>
            </p>
          </section>

          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <BookingLink>Umów rozmowę</BookingLink>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/demo">Zamów serwis demo</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
