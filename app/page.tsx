import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { Powieksz } from "@/components/powieksz"
import { Zakladki } from "@/components/zakladki"
import { Nowosci } from "@/components/nowosci"
import { SchematIntegracji } from "@/components/schemat-integracji"
import { Zaproszenie } from "@/components/zaproszenie"
import { Button } from "@/components/ui/button"
import { withSeo } from "@/lib/seo"
import { latRozwojuBpp, odmienLata } from "@/lib/staz"

export const metadata: Metadata = withSeo("/", {
  title: "Bibliografia Publikacji Pracowników - System zarządzania publikacjami naukowymi",
  description:
    "Profesjonalny system bibliograficzny klasy CRIS do katalogowania publikacji pracowników jednostek naukowych. Oprogramowanie open source na licencji MIT.",
})

const FUNKCJE: { title: string; text: string; tags?: string; link?: { href: string; label: string } }[] = [
  {
    title: "Katalogowanie publikacji",
    text: "Dokumentowanie różnego typu publikacji: książki, artykuły, materiały konferencyjne",
  },
  {
    title: "Zarządzanie autorami",
    text: "Tworzenie wykazów dorobku naukowego pracowników przy awansach i konkursach",
  },
  {
    title: "Wyszukiwanie i przeglądanie",
    text: "Pełnotekstowe wyszukiwanie, filtry i zaawansowane zapytania w publicznym katalogu",
  },
  {
    title: "Import danych",
    text: "Automatyczne pobieranie danych z krajowych i światowych źródeł",
    tags: "PBN, DSpace, Crossref, Web of Science, BibTeX, Plik PDF, Zgłoszenia prac, Inne",
    link: { href: "/harmonogram#migracja", label: "Przeniesiemy też dane z Waszego dotychczasowego systemu" },
  },
  {
    title: "Eksport danych",
    text: "Udostępnianie i wymiana danych z systemami zewnętrznymi",
    tags: "PBN, DSpace, JSON API, OAI-PMH, Strona WWW, BibTeX",
  },
  {
    title: "Asystent AI przez serwer MCP",
    text: "Podłącz bazę do Claude, ChatGPT lub innego asystenta i pytaj o dorobek naukowy zwykłym językiem",
    link: { href: "/bpp-ai", label: "Poznaj BPP-MCP" },
  },
  {
    title: "Federacje",
    text: "Obsługa wielu instytucji na jednej instalacji oprogramowania",
  },
  {
    title: "Wsparcie ewaluacji",
    text: "Automatyczna punktacja wg list MNiSW, analiza slotów i przygotowanie danych do ewaluacji",
  },
  {
    title: "Open Access",
    text: "Automatyczna klasyfikacja i monitorowanie publikacji w otwartym dostępie",
  },
  {
    title: "Dostęp przez WWW",
    text: "Interfejs webowy dostępny z każdego urządzenia i przeglądarki",
  },
  {
    title: "Licencja MIT",
    text: "Oprogramowanie open source bez dodatkowych opłat licencyjnych",
  },
]

const REDAGOWANIE = [
  "Wyszukiwanie po tytule, autorze, DOI i ISBN",
  "Dodawanie po DOI, z PBN i BibTeX",
  "Uzupełnianie z Crossref i PBN",
  "Historia zmian z przywracaniem wersji",
  "Wykrywanie duplikatów",
  "Kosz",
  "Uprawnienia przez grupy",
]

const PYTANIA = [
  "„wspólne prace Kowalskiego i Nowaka”",
  "„publikacje bez DOI z lat 2021–2022”",
  "„najlepsi autorzy Wydziału Prawa”",
  "„ile prac miał każdy wydział”",
]

export default function HomePage() {
  const latRozwoju = latRozwojuBpp()
  const wSkrocie = [
    [String(latRozwoju), `${odmienLata(latRozwoju)} rozwoju`],
    ["MIT", "licencja open source"],
    ["0 zł", "za licencję"],
    ["7+", "aktywnych wdrożeń"],
    ["15+", "integracji i standardów wymiany danych"],
    ["AI", "natywny serwer MCP"],
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        <section className="overflow-hidden bg-[var(--pomarancz)]">
          <div className="container grid gap-x-14 gap-y-10 pt-[100px] md:pt-[148px] lg:min-h-[640px] lg:grid-cols-2">
            <div className="lg:pb-16">
              <h1>Bibliografia Publikacji Pracowników</h1>
              <p className="mt-6 font-semibold">Oprogramowanie Open Source</p>
              <p className="mt-2.5 max-w-[52ch] text-[1.1875rem] font-medium">
              Profesjonalny system bibliograficzny klasy CRIS do katalogowania i zarządzania publikacjami pracowników jednostek
              naukowych. Modyfikowany pod najdrobniejsze zarządzenia Ministerstwa czy wahnięcia API PBN-u. Przez{" "}
              <span suppressHydrationWarning>
                {latRozwoju} {odmienLata(latRozwoju)}
              </span>{" "}
              tworzony dla ludzi, zaś od 2026 również z myślą o maszynach. O dorobek uczelni zapytasz zwyczajnie —
              po polsku, wprost w BPP albo przez swojego asystenta AI, podłączonego natywnym serwerem MCP.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button size="lg" asChild>
                  <Link href="/demo">Zamów serwis demo</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/o-systemie">Dowiedz się więcej</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/wyszukiwanie-ai">Wyszukiwanie AI</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/bpp-cris">BPP-CRIS</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-72 lg:h-auto">
              <Powieksz src="/images/ewaluacja/szczegoly-autora.webp" alt="Metryki autora w systemie BPP, dane fikcyjne" width={1600} height={1668} className="absolute inset-0">
                <Image
                  src="/images/ewaluacja/szczegoly-autora.webp"
                  alt="Metryki autora w systemie BPP, dane fikcyjne"
                  width={1600}
                  height={1668}
                  sizes="900px"
                  priority
                  className="absolute left-0 top-0 w-[620px] max-w-none shadow-[-18px_18px_0_#c25e06] lg:w-[900px]"
                />
              </Powieksz>
              <span className="absolute bottom-0 left-0 bg-foreground px-3.5 py-1.5 text-xs text-white">Dane fikcyjne</span>
            </div>
          </div>
        </section>

        <Zakladki wMain />
        <section id="schemat" className="sekcja">
          <div className="container">
            <h2>BPP — centralny punkt przyjmowania i obróbki metadanych publikacji na uczelni</h2>
            <SchematIntegracji />
            <p className="mt-8 text-sm">
              otwarte oprogramowanie, wsparcie komercyjne przez{" "}
              <a href="https://www.iplweb.pl/" target="_blank" rel="noopener noreferrer" className="odsylacz">
                iplweb.pl
              </a>
            </p>
          </div>
        </section>

        <section id="mozliwosci" className="sekcja bg-secondary">
          <div className="container uklad">
            <div>
              <h2>Kluczowe możliwości systemu</h2>
              <p className="mt-5 text-lg">
                Kompleksowe rozwiązanie do zarządzania dorobkiem naukowym pracowników uczelni
              </p>
              <Button size="lg" className="mt-7" asChild>
                <Link href="/mozliwosci">Wszystkie możliwości systemu</Link>
              </Button>
            </div>
            <ul className="spis">
              {FUNKCJE.map(({ title, text, tags, link }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <div>
                    <p>{text}</p>
                    {tags && <p className="mt-2">{tags}</p>}
                    {link && (
                      <p className="mt-2">
                        <Link href={link.href} className="odsylacz">
                          {link.label}
                        </Link>
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="raporty" className="sekcja">
          <div className="container grid items-center gap-x-16 gap-y-8 lg:grid-cols-[5fr_7fr]">
            <div>
              <h2>Raporty i analizy</h2>
              <p className="mb-5 mt-4 text-lg">
                Generowanie raportów dla jednostek, wydziałów i indywidualnych autorów oraz metryki ewaluacyjne
              </p>
              <Link href="/mozliwosci#raporty" className="odsylacz">
                Raporty i metryki ewaluacyjne
              </Link>
            </div>
            <Zrzut src="/images/ewaluacja/wykorzystanie-slotow.webp" alt="Wykorzystanie slotów w BPP, dane fikcyjne" height={1368} />
          </div>
        </section>

        <section id="wyszukiwanie-ai" className="sekcja bg-foreground text-white">
          <div className="container grid items-center gap-x-16 gap-y-8 lg:grid-cols-[5fr_7fr]">
            <div>
              <h2>Wyszukiwanie AI</h2>
              <p className="mb-5 mt-4 text-lg">
                Redaktor pyta własnymi słowami, a BPP zamienia pytanie na zapytanie do bazy i pokazuje wynik
              </p>
              <ul className="mb-6 text-[1.375rem] font-semibold leading-snug">
                {PYTANIA.map((pytanie) => (
                  <li key={pytanie} className="py-1.5">
                    {pytanie}
                  </li>
                ))}
              </ul>
              <Link href="/wyszukiwanie-ai" className="odsylacz">
                Przykłady pytań i odpowiedzi
              </Link>
            </div>
            <Zrzut src="/images/wyszukiwanie-ai/ranking.webp" alt="Ranking autorów Wydziału Prawa w BPP, dane fikcyjne" height={976} />
          </div>
        </section>

        <section className="sekcja">
          <div className="container grid items-center gap-x-16 gap-y-8 lg:grid-cols-[5fr_7fr]">
            <div>
              <h2>Redagowanie</h2>
              <p className="mb-5 mt-4 text-lg">
                Moduł dla bibliotekarzy i redaktorów: wprowadzanie, poprawianie i porządkowanie bazy publikacji
              </p>
              <ul className="mb-6">
                {REDAGOWANIE.map((funkcja) => (
                  <li key={funkcja} className="py-0.5">
                    {funkcja}
                  </li>
                ))}
              </ul>
              <Link href="/mozliwosci#redagowanie" className="odsylacz">
                Możliwości redagowania
              </Link>
            </div>
            <Zrzut src="/images/odczyt-pdf/importer-autorzy.webp" alt="Importer publikacji w BPP, dane fikcyjne" height={1313} />
          </div>
        </section>

        <Nowosci />

        <section id="w-skrocie" className="sekcja">
          <div className="container">
            <h2>BPP w skrócie</h2>
            <dl className="mt-10 grid grid-cols-2 justify-between gap-8 md:grid-cols-3 lg:grid-cols-[repeat(6,auto)]">
              {wSkrocie.map(([liczba, opis]) => (
                <div key={opis} className="flex flex-col">
                  <dt className="order-2 mt-2 max-w-[15ch] leading-snug" suppressHydrationWarning>
                    {opis}
                  </dt>
                  <dd className="text-[2.75rem] font-[760] leading-none lg:text-[3.5rem]" suppressHydrationWarning>
                    {liczba}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Zaproszenie>Zamów serwis demonstracyjny lub skontaktuj się z nami w sprawie wdrożenia</Zaproszenie>
      </main>

      <Footer />
    </div>
  )
}

/** Zrzut ekranu przycięty od dołu: na stronie głównej ma pokazać charakter strony, nie całość. */
function Zrzut({ src, alt, height }: { src: string; alt: string; height: number }) {
  return (
    <Powieksz src={src} alt={alt} width={1600} height={height} className="max-h-[430px] overflow-hidden border">
      <Image src={src} alt={alt} width={1600} height={height} sizes="(min-width: 1024px) 670px, 100vw" className="h-auto w-full" />
    </Powieksz>
  )
}
