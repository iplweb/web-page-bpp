import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BookingLink } from "@/components/booking-link"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = withSeo("/pierwszy-miesiac", {
  title: "Pierwszy miesiąc z BPP - Bibliografia Publikacji Pracowników",
  description:
    "Co zrobić w BPP po wdrożeniu, krok po kroku: konta zespołu, import pracowników i POL-on, dorobek z PBN, duplikaty, dyscypliny, zgłoszenia prac, oświadczenia, wysyłka do PBN i raporty.",
})

// Order and screen names follow the BPP user documentation (docs/ in the bpp
// repository). Every link was checked to return 200 on iplweb.github.io/bpp.
const DOCS = "https://iplweb.github.io/bpp"

type Krok = { title: string; text: string; where?: string; links: { href: string; text: string }[] }

const KROKI: Krok[] = [
  {
    title: "Konta dla zespołu",
    text: "Załóż konta osobom z biblioteki i nadaj im grupy: „wprowadzanie danych” do redagowania, „generowanie raportów” do raportów, „zgłoszenia publikacji” do obsługi zgłoszeń.",
    where: "redagowanie → Administracja → Użytkownicy",
    links: [
      { href: `${DOCS}/administrator/dodawanie-uzytkownika/`, text: "Dodawanie użytkowników" },
      { href: `${DOCS}/administrator/grupy-uprawnien/`, text: "Grupy uprawnień" },
    ],
  },
  {
    title: "Pracownicy i jednostki z pliku",
    text: "Wczytaj listę pracowników z arkusza XLSX, np. z eksportu z systemu kadrowego. BPP dopasuje osoby do autorów, dopisze jednostki i daty zatrudnienia. Jest plik wzorcowy do pobrania.",
    where: "operacje → import pracowników i jednostek",
    links: [{ href: `${DOCS}/administrator/import-pracownikow/`, text: "Import pracowników" }],
  },
  {
    title: "Dyscypliny i liczba N z POL-on",
    text: "Wczytaj zestawienie z POL-on: dyscypliny, rodzaj autora i wymiar etatu na dany rok. Za pierwszym razem bez zapisu do bazy, jako podgląd.",
    where: "operacje → import z POLON",
    links: [{ href: `${DOCS}/redaktor/import-polon-liczba-n/#import-krok-po-kroku`, text: "Import z POL-on i liczba N" }],
  },
  {
    title: "Dorobek z PBN",
    text: "Zaloguj się do PBN z poziomu BPP i pobierz dorobek uczelni: prace, autorów, źródła i oświadczenia. Import nie nadpisuje prac, które już są w BPP.",
    where: "PBN → Import z PBN",
    links: [
      { href: `${DOCS}/redaktor/pbn-wysylka-i-synchronizacja/#import-pobieranie-komparatory`, text: "Import z PBN" },
    ],
  },
  {
    title: "Duplikaty",
    text: "Po imporcie ta sama osoba albo to samo czasopismo bywa w bazie dwa razy. Deduplikatory wyszukują takie pary; Ty decydujesz, co scalić.",
    where: "operacje → deduplikator autorów, deduplikator źródeł, deduplikator publikacji",
    links: [
      { href: `${DOCS}/redaktor/duplikaty/`, text: "Duplikaty autorów i źródeł" },
      { href: `${DOCS}/redaktor/duplikaty-publikacji/`, text: "Duplikaty publikacji" },
    ],
  },
  {
    title: "Rozbieżności dyscyplin",
    text: "Sprawdź prace, w których dyscyplina przy autorze nie zgadza się z dyscypliną przypisaną mu na rok pracy. Takie prace nie liczą się w ewaluacji tak, jak powinny.",
    where: "operacje → rozbieżności dyscyplin autorów",
    links: [{ href: `${DOCS}/redaktor/rozbieznosci-dyscyplin/#rozbieznosci-autorow`, text: "Rozbieżności dyscyplin" }],
  },
  {
    title: "Zgłoszenia prac przez autorów",
    text: "Poinformuj pracowników o formularzu „Zgłoś publikację”. Każde zgłoszenie przychodzi e-mailem do redaktora, który je sprawdza i dopisuje pracę albo zwraca do poprawki.",
    where: "redagowanie → Zgłoszenia publikacji",
    links: [
      { href: `${DOCS}/uzytkownik/zgloszenie-publikacji/`, text: "Jak zgłosić publikację (dla autorów)" },
      { href: `${DOCS}/redaktor/obsluga-zgloszen/`, text: "Obsługa zgłoszeń" },
    ],
  },
  {
    title: "Oświadczenia",
    text: "Wydrukuj oświadczenia autorów: dla jednej pracy z jej strony albo wiele naraz. Do PBN oświadczenia jadą razem z pracą.",
    where: "ewaluacja → wydruk oświadczeń",
    links: [{ href: `${DOCS}/redaktor/oswiadczenia/`, text: "Oświadczenia autorów" }],
  },
  {
    title: "Wysyłka do PBN",
    text: "Wyślij do PBN jedną pracę albo wiele naraz i sprawdź wynik w kolejce eksportu. Przy komunikacie o błędzie dokumentacja podpowiada, co poprawić.",
    where: "przycisk wysyłki w rekordzie pracy albo akcja „Wyślij do PBN w tle” na liście prac",
    links: [{ href: `${DOCS}/redaktor/pbn-wysylka-i-synchronizacja/#jedna-praca`, text: "Wysyłanie prac do PBN" }],
  },
  {
    title: "Raporty i ewaluacja",
    text: "Listy prac do Worda i Excela, ranking autorów, punkty i sloty, metryki ewaluacyjne autorów i jednostek.",
    where: "menu raporty i ewaluacja",
    links: [
      { href: `${DOCS}/uzytkownik/raporty-krok-po-kroku/`, text: "Raporty krok po kroku" },
      { href: `${DOCS}/redaktor/metryki-ewaluacyjne/`, text: "Metryki ewaluacyjne" },
    ],
  },
]

const linkClass = "font-medium text-primary hover:underline"

export default function PierwszyMiesiacPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container mx-auto max-w-4xl px-4 py-12">
          <h1 className="mb-4 text-4xl font-bold text-balance">Pierwszy miesiąc z BPP</h1>
          <p className="mb-10 max-w-[70ch] text-lg text-muted-foreground text-pretty">
            System działa, co dalej? Kolejne kroki dla biblioteki, w tej kolejności. Przy każdym: gdzie to jest
            w menu i link do instrukcji.
          </p>

          <ol className="border-t">
            {KROKI.map((krok, i) => (
              <li key={krok.title} className="grid gap-2 border-b py-6 sm:grid-cols-[3rem_1fr]">
                <span className="text-2xl font-bold text-primary tabular-nums">{i + 1}.</span>
                <div>
                  <h2 className="text-lg font-semibold">{krok.title}</h2>
                  <p className="mt-1 text-muted-foreground text-pretty">{krok.text}</p>
                  {krok.where && (
                    <p className="mt-2 text-sm">
                      <span className="text-muted-foreground">Gdzie: </span>
                      <strong>{krok.where}</strong>
                    </p>
                  )}
                  <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                    {krok.links.map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {link.text} →
                      </a>
                    ))}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-8 text-muted-foreground text-pretty">
            Co roku w styczniu wraca lista: dyscypliny autorów, punktacja i dyscypliny czasopism na nowy rok.{" "}
            <a href={`${DOCS}/redaktor/nowy-rok/`} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Nowy rok w BPP — lista kontrolna →
            </a>
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <BookingLink>Umów rozmowę</BookingLink>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/harmonogram">Harmonogram wdrożenia</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
