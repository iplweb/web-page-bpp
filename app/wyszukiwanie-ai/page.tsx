import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import Link from "next/link"
import { Coins, ShieldCheck, SlidersHorizontal, UserCheck } from "lucide-react"
import { BookingLink } from "@/components/booking-link"
import { Galeria, type Zrzut } from "@/components/galeria"
import { Navigation } from "@/components/navigation"
import { Zakladki } from "@/components/zakladki"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = withSeo("/wyszukiwanie-ai", {
  title: "Wyszukiwanie AI własnymi słowami - Bibliografia Publikacji Pracowników",
  description:
    "Zadaj pytanie po polsku, a BPP zamieni je na zapytanie do bazy i pokaże listę prac, ranking autorów albo tabelę. Przykłady pytań i odpowiedzi, zasada działania, dane i koszty.",
})

const questions = [
  {
    title: "Publikacje",
    items: [
      "prace Kowalskiego z 2023 roku",
      "wspólne prace Kowalskiego i Nowaka",
      "artykuły po angielsku za co najmniej 100 punktów",
      "publikacje bez DOI z lat 2021–2022",
    ],
  },
  { title: "Osoby", items: ["profesorowie bez ORCID", "autorzy z Wydziału Prawa", "autorzy prac o cukrzycy"] },
  {
    title: "Rankingi",
    items: ["najlepsi autorzy Wydziału Prawa w latach 2022–2024", "najczęściej cytowani autorzy od 2022 roku"],
  },
  {
    title: "Zestawienia",
    items: [
      "ile prac miał każdy wydział w latach 2021–2024",
      "ile punktów zdobyła uczelnia w każdym roku od 2021",
      "w jakich czasopismach publikuje Kowalski i ile razy",
    ],
  },
]

const ODPOWIEDZI: Zrzut[] = [
  {
    id: "lista",
    nazwa: "Lista prac",
    pytanie: "prace Billewicza po angielsku za co najmniej 100 punktow od 2022",
    opis: "Nazwisko, język, punkty i lata trafiły do zapytania, które widać w polu nad wynikami.",
    src: "/images/wyszukiwanie-ai/lista.webp",
    width: 1600,
    height: 1207,
    alt: "Wyniki wyszukiwania: zapytanie z nazwiskiem Billewicz, językiem angielskim, progiem 100 punktów i rokiem od 2022, pod nim dwie znalezione prace",
  },
  {
    id: "ranking",
    nazwa: "Ranking autorów",
    pytanie: "najlepsi autorzy Wydziału Prawa i Sejmikowania w latach 2022–2024",
    opis: "Ranking autorów według punktów. Nad wynikami BPP pisze, jak zrozumiał pytanie: jaka kolejność, jakie lata i który wydział.",
    src: "/images/wyszukiwanie-ai/ranking.webp",
    width: 1600,
    height: 976,
    alt: "Ranking autorów Wydziału Prawa i Sejmikowania za lata 2022–2024, od najwyższej sumy punktów",
  },
  {
    id: "tabela",
    nazwa: "Tabela krzyżowa",
    pytanie: "ile prac miał każdy wydział w latach 2021–2024, rok po roku",
    opis: "Wydziały w wierszach, lata w kolumnach. Wiersze, kolumny i to, co liczone, zmienisz z listy, bez zadawania pytania od nowa.",
    src: "/images/wyszukiwanie-ai/tabela-wynik.webp",
    width: 1600,
    height: 740,
    alt: "Tabela krzyżowa z liczbą prac czterech wydziałów w latach 2021–2024 i sumami",
  },
]

const facts = [
  {
    icon: UserCheck,
    title: "Dla kogo",
    description:
      "Dla redaktorów i administratorów, w menu „szukaj → własnymi słowami (AI)”. Czytelnicy publicznego katalogu szukają jak dotąd.",
  },
  {
    icon: ShieldCheck,
    title: "Co trafia do modelu",
    description:
      "Pytanie dokładnie tak, jak je wpisano, opis budowy bazy (nazwy pól, wartości list, np. języki) oraz podobne nazwy czasopism, jednostek, wydawców i konferencji, gdy pytanie ich dotyczy. Wyniki i login nie są wysyłane, a nazwisko tylko wtedy, gdy jest w pytaniu.",
  },
  {
    icon: SlidersHorizontal,
    title: "Model do wyboru",
    description:
      "Domyślnie Mistral z Francji, na serwerze w Unii Europejskiej. Uczelnia może wskazać inny, także działający na własnym serwerze.",
  },
  {
    icon: Coins,
    title: "Koszty pod kontrolą",
    description:
      "Jedno pytanie kosztuje zwykle mniej niż grosz. Administrator ustawia limity: dzienny na osobę, dzienny i miesięczny, i widzi dziennik pytań z kosztami.",
  },
]

export default function WyszukiwanieAiPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container pb-24">
          <div className="pas">
            <h1>Wyszukiwanie AI: pytaj własnymi słowami</h1>
            <p>
              Napisz, czego szukasz, zwykłym zdaniem. BPP zamieni je na zapytanie do bazy i pokaże listę prac, ranking
              autorów albo tabelę.
            </p>
          </div>

          <Zakladki />

          <section id="pytanie" className="uklad mb-24">
            {/* Dawny adres tej sekcji. */}
            <span id="pytania" className="absolute" />
            <div>
              <p aria-hidden="true" className="krok">1</p>
              <h2 className="mt-4">Wpisz pytanie własnymi słowami</h2>
              <p>Zwykłym zdaniem, po polsku lub po angielsku. Literówki nie przeszkadzają.</p>
            </div>
            <div>
              <div className="border-2 border-foreground bg-white p-5 sm:p-7">
                <p className="text-sm font-semibold">Zadaj pytanie po polsku:</p>
                <p className="mt-2 text-2xl font-semibold leading-snug">
                  prace Billewicza po angielsku za co najmniej 100 punktow od 2022
                </p>
              </div>
              <h3 className="mt-10">O co można zapytać</h3>
              <div className="mt-4 grid gap-x-12 gap-y-7 sm:grid-cols-2">
                {questions.map((group) => (
                  <div key={group.title}>
                    <h4 className="font-bold">{group.title}</h4>
                    <ul className="kwadraty">
                      {group.items.map((item) => (
                        <li key={item}>„{item}”</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="zapytanie" className="pasmo">
            {/* Dawny adres tej sekcji. */}
            <span id="jak-dziala" className="absolute" />
            <div className="uklad">
              <div>
                <p aria-hidden="true" className="krok">2</p>
                <h2 className="mt-4">BPP zamieni je na zapytanie do bazy</h2>
                <p>
                  Model językowy zapisuje pytanie w języku DjangoQL. BPP sprawdza zapytanie i próbnie je wykonuje, a błędne
                  odsyła do poprawy.
                </p>
              </div>
              <div>
                <pre tabIndex={0} role="region" aria-label="Zapytanie w języku DjangoQL" className="overflow-x-auto bg-foreground p-5 font-mono text-[1.0625rem] leading-relaxed text-white sm:p-7">
                  <code>{`autorzy.autor.nazwisko ~ "Billewicz"
and jezyk.nazwa = "angielski"
and punkty_kbn >= 100
and rok >= 2022`}</code>
                </pre>
                <dl className="mt-8 grid gap-x-12 gap-y-7 sm:grid-cols-2">
                  <div>
                    <dt className="font-bold">Pytanie o najlepszych autorów</dt>
                    <dd className="mt-1">BPP otworzy gotowy ranking autorów, z latami i wydziałem z pytania.</dd>
                  </div>
                  <div>
                    <dt className="font-bold">Pytanie „ile”</dt>
                    <dd className="mt-1">BPP ułoży tabelę krzyżową, np. wydziały i lata.</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-bold">Pytanie, na które baza nie odpowie</dt>
                    <dd className="mt-1">
                      Na „która praca jest najciekawsza” BPP nie zgaduje, tylko mówi dlaczego i podpowiada, o co zapytać:
                      <span className="mt-3 block border-l-[6px] border-[#a5160c] bg-white px-5 py-4">
                        Pytanie jest ocenne i nieostre — nie ma obiektywnego kryterium określającego, która praca jest
                        „najciekawsza”. Można natomiast wyszukać prace według konkretnych kryteriów, np. liczby cytowań,
                        punktacji lub tematu.
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          <section id="wynik" className="mb-24">
            {/* Dawny adres tej sekcji. */}
            <span id="odpowiedzi" className="absolute" />
            <p aria-hidden="true" className="krok">3</p>
            <h2 className="mt-4">BPP pokaże wynik z Twojej bazy</h2>
            <p className="mb-10">
              Wyniki pochodzą wprost z bazy, nie od modelu. Poniżej prawdziwe odpowiedzi systemu na bazie demonstracyjnej;
              osoby i prace są zmyślone.
            </p>
            <Galeria zrzuty={ODPOWIEDZI} etykieta="Rodzaje odpowiedzi" />
          </section>

          <section id="poprawki" className="uklad mb-24 border-t border-border pt-14">
            <div>
              <p aria-hidden="true" className="krok">4</p>
              <h2 className="mt-4">Popraw zapytanie, pobierz wyniki</h2>
            </div>
            <ul className="kwadraty text-lg">
              <li>Zapytanie widać nad wynikami: możesz je poprawić i uruchomić jeszcze raz.</li>
              <li>Wyniki pobierzesz jako CSV, XLSX, HTML lub DOCX.</li>
              <li>Tematu BPP szuka w tytułach i słowach kluczowych. Nie przeszukuje treści plików PDF.</li>
              <li>Wyszukiwanie niczego w bazie nie zmienia.</li>
              <li>
                <a
                  href="https://iplweb.github.io/bpp/uzytkownik/wyszukiwanie-precyzyjne/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="odsylacz"
                >
                  Wyszukiwanie precyzyjne w dokumentacji
                </a>
              </li>
            </ul>
          </section>

          <section id="dane-i-koszty" className="mb-16">
            <h2 className="mb-6">Dostęp, dane i koszty</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {facts.map((fact) => (
                <Card key={fact.title}>
                  <CardHeader>
                    <CardTitle>{fact.title}</CardTitle>
                    <CardDescription>{fact.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
            <p className="mt-6 text-muted-foreground text-pretty">
              Funkcja jest włączona, ale zaczyna działać dopiero po skonfigurowaniu modelu. Administrator może ją
              wyłączyć w ustawieniach uczelni. Model może źle zrozumieć pytanie, dlatego przed użyciem wyników warto
              spojrzeć na zapytanie nad nimi.
            </p>
          </section>

          <section className="mb-12 flex gap-4 bg-secondary p-6">
            <div>
              <h2 className="mb-2 text-xl font-bold">Masz już asystenta AI?</h2>
              <p className="mb-3 text-muted-foreground text-pretty">
                To osobna możliwość: serwer MCP podłącza BPP do Claude, ChatGPT i innych asystentów. Rozmawiasz wtedy
                w asystencie, a on sam sięga do bazy, składa zestawienia i rysuje wykresy.
              </p>
              <Link href="/rozmowa-z-baza" className="mr-6 font-medium text-primary hover:underline">
                Rozmowa z bazą (AI) →
              </Link>
              <Link href="/bpp-ai" className="font-medium text-primary hover:underline">
                Asystent AI przez serwer MCP →
              </Link>
            </div>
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
