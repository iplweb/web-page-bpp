import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Bot, Coins, MessageSquare, Search, ShieldCheck, SlidersHorizontal, Sparkles, UserCheck } from "lucide-react"
import { BookingLink } from "@/components/booking-link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = withSeo("/wyszukiwanie-ai", {
  title: "Wyszukiwanie AI własnymi słowami - Bibliografia Publikacji Pracowników",
  description:
    "Zadaj pytanie po polsku, a BPP zamieni je na zapytanie do bazy i pokaże listę prac, ranking autorów albo tabelę. Przykłady pytań i odpowiedzi, zasada działania, dane i koszty.",
})

const steps = [
  {
    icon: MessageSquare,
    title: "Piszesz pytanie",
    description: "Zwykłym zdaniem, po polsku lub po angielsku. Literówki nie przeszkadzają.",
  },
  {
    icon: Sparkles,
    title: "Model układa zapytanie",
    description:
      "Model językowy zamienia pytanie na zapytanie do bazy. BPP sprawdza je i próbnie wykonuje, a błędne odsyła do poprawy.",
  },
  {
    icon: Search,
    title: "BPP szuka",
    description:
      "Wyniki pochodzą wprost z Twojej bazy, nie od modelu. Zapytanie widać nad nimi: możesz je poprawić, a wyniki pobrać.",
  },
]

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

const answers = [
  {
    question: "prace Billewicza po angielsku za co najmniej 100 punktow od 2022",
    text: "Lista prac. Nazwisko, język, punkty i lata trafiły do zapytania, które widać w polu nad wynikami. Wyniki pobierzesz jako CSV, XLSX, HTML lub DOCX.",
    src: "/images/wyszukiwanie-ai/lista.webp",
    width: 1600,
    height: 1207,
    alt: "Wyniki wyszukiwania: zapytanie z nazwiskiem Billewicz, językiem angielskim, progiem 100 punktów i rokiem od 2022, pod nim dwie znalezione prace",
  },
  {
    question: "ile prac miał każdy wydział w latach 2021–2024, rok po roku",
    text: "Tabela krzyżowa: wydziały w wierszach, lata w kolumnach. Wiersze, kolumny i to, co liczone, zmienisz z listy, bez zadawania pytania od nowa.",
    src: "/images/wyszukiwanie-ai/tabela.webp",
    width: 1600,
    height: 1613,
    alt: "Tabela krzyżowa z liczbą prac czterech wydziałów w latach 2021–2024 i sumami",
  },
  {
    question: "najlepsi autorzy Wydziału Prawa i Sejmikowania w latach 2022–2024",
    text: "Ranking autorów według punktów. Nad wynikami BPP pisze, jak zrozumiał pytanie: jaka kolejność, jakie lata i który wydział.",
    src: "/images/wyszukiwanie-ai/ranking.webp",
    width: 1600,
    height: 976,
    alt: "Ranking autorów Wydziału Prawa i Sejmikowania za lata 2022–2024, od najwyższej sumy punktów",
  },
  {
    question: "która praca jest najciekawsza",
    text: "Tego z bazy nie da się odczytać. BPP nie zgaduje, tylko mówi dlaczego i podpowiada, o co zapytać.",
    src: "/images/wyszukiwanie-ai/odmowa.webp",
    width: 1600,
    height: 260,
    alt: "Komunikat: pytanie jest ocenne i nieostre, można wyszukać prace według liczby cytowań, punktacji lub tematu",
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
      "Treść pytania i opis budowy bazy: nazwy pól i wartości list, np. języki. Wyniki i login nie są wysyłane, a nazwisko tylko wtedy, gdy jest w pytaniu.",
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
      "Jedno pytanie kosztuje zwykle mniej niż grosz. Administrator ustawia limit dzienny i miesięczny i widzi dziennik pytań z kosztami.",
  },
]

export default function WyszukiwanieAiPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container mx-auto max-w-5xl px-4 py-12">
          <div className="mb-12 text-center">
            <h1 className="mb-6 text-4xl font-bold text-balance">Wyszukiwanie AI: pytaj własnymi słowami</h1>
            <p className="mx-auto max-w-3xl text-xl text-muted-foreground text-pretty">
              Napisz, czego szukasz, zwykłym zdaniem. BPP zamieni je na zapytanie do bazy i pokaże listę prac, ranking
              autorów albo tabelę.
            </p>
          </div>

          <figure className="mb-16">
            <Image
              src="/images/wyszukiwanie-ai/formularz.webp"
              alt="Formularz wyszukiwania: przykłady pytań do kliknięcia, a pod nimi pole z pytaniem o prace Billewicza po angielsku"
              width={1600}
              height={903}
              priority
              sizes="(max-width: 1024px) 100vw, 992px"
              className="h-auto w-full rounded-lg border shadow-sm"
            />
            <figcaption className="mt-3 text-center text-sm text-muted-foreground">
              Przykład można kliknąć, a potem wpisać własne nazwisko, jednostkę i lata
            </figcaption>
          </figure>

          <section id="jak-dziala" className="mb-16 scroll-mt-24">
            <h2 className="mb-6 text-3xl font-bold text-balance">Jak to działa</h2>
            <ol className="grid gap-6 md:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <Card className="h-full">
                    <CardHeader>
                      <step.icon className="mb-2 h-10 w-10 text-primary" aria-hidden />
                      <CardTitle>
                        {index + 1}. {step.title}
                      </CardTitle>
                      <CardDescription>{step.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-muted-foreground text-pretty">
              Wyszukiwanie obejmuje opisy publikacji i autorów; tematu szuka w tytułach i słowach kluczowych. Nie
              przeszukuje treści plików PDF i niczego w bazie nie zmienia.
            </p>
          </section>

          <section id="pytania" className="mb-16 scroll-mt-24">
            <h2 className="mb-6 text-3xl font-bold text-balance">O co można zapytać</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {questions.map((group) => (
                <Card key={group.title}>
                  <CardHeader>
                    <CardTitle>{group.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {group.items.map((item) => (
                        <li key={item}>„{item}”</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section id="odpowiedzi" className="mb-16 scroll-mt-24">
            <h2 className="mb-6 text-3xl font-bold text-balance">Cztery pytania i odpowiedzi</h2>
            <div className="space-y-12">
              {answers.map((answer) => (
                <article key={answer.src}>
                  <h3 className="mb-2 text-xl font-semibold text-balance">„{answer.question}”</h3>
                  <p className="mb-4 text-muted-foreground text-pretty">{answer.text}</p>
                  <Image
                    src={answer.src}
                    alt={answer.alt}
                    width={answer.width}
                    height={answer.height}
                    sizes="(max-width: 1024px) 100vw, 992px"
                    className="h-auto w-full rounded-lg border shadow-sm"
                  />
                </article>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Prawdziwe odpowiedzi systemu na bazie demonstracyjnej. Osoby i prace są zmyślone.
            </p>
          </section>

          <section id="dane-i-koszty" className="mb-16 scroll-mt-24">
            <h2 className="mb-6 text-3xl font-bold text-balance">Dostęp, dane i koszty</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {facts.map((fact) => (
                <Card key={fact.title}>
                  <CardHeader>
                    <fact.icon className="mb-2 h-10 w-10 text-primary" aria-hidden />
                    <CardTitle>{fact.title}</CardTitle>
                    <CardDescription>{fact.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
            <p className="mt-6 text-muted-foreground text-pretty">
              Funkcja jest opcjonalna i domyślnie wyłączona. Model może źle zrozumieć pytanie, dlatego przed użyciem
              wyników warto spojrzeć na zapytanie nad nimi.
            </p>
          </section>

          <section className="mb-12 flex gap-4 rounded-lg border border-primary/30 bg-primary/5 p-6">
            <Bot className="mt-1 h-8 w-8 shrink-0 text-primary" aria-hidden />
            <div>
              <h2 className="mb-2 text-xl font-bold">Masz już asystenta AI?</h2>
              <p className="mb-3 text-muted-foreground text-pretty">
                To osobna możliwość: serwer MCP podłącza BPP do Claude, ChatGPT i innych asystentów. Rozmawiasz wtedy
                w asystencie, a on sam sięga do bazy, składa zestawienia i rysuje wykresy.
              </p>
              <Link href="/bpp-ai" className="font-medium text-primary hover:underline">
                Asystent AI przez serwer MCP →
              </Link>
            </div>
          </section>

          <div className="flex flex-wrap justify-center gap-3">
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
