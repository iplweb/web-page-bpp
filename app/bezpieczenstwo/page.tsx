import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import Link from "next/link"
import { Code, DatabaseBackup, History, KeyRound, Lock, Server, ShieldCheck, Users } from "lucide-react"
import { BookingLink } from "@/components/booking-link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = withSeo("/bezpieczenstwo", {
  title: "Bezpieczeństwo i RODO - Bibliografia Publikacji Pracowników",
  description:
    "Gdzie są dane BPP, kopie zapasowe, logowanie kontem instytucji, uprawnienia, historia zmian, aktualizacje bezpieczeństwa i dane osobowe w systemie. Krótka lista dla działu IT.",
})

// Every statement here comes from the BPP documentation (docs/administrator,
// docs/bezpieczenstwo), the BPP code (src/bpp/models/autor.py, settings) or the
// bpp-deploy documentation (docs/eksploatacja, docs/architektura, docs/konfiguracja).
// Check there before adding anything.

const DOCS = "https://iplweb.github.io/bpp"
const DEPLOY_DOCS = "https://iplweb.github.io/bpp-deploy"

const SECTIONS = [
  {
    icon: Server,
    title: "Gdzie są dane",
    points: [
      "BPP działa na serwerze uczelni albo na hostingu, który wskażecie (na życzenie także na naszym serwerze w UE). To nie jest usługa w cudzej chmurze (SaaS).",
      "Baza danych, pliki dołączone do zgłoszeń i kopie zapasowe są pod Waszą kontrolą.",
      "Pełna kopia bazy jest na Waszym serwerze, więc dane zawsze macie u siebie.",
    ],
  },
  {
    icon: DatabaseBackup,
    title: "Kopie zapasowe",
    points: [
      "Co noc kopia bazy danych, plików i konfiguracji. Na serwerze zostaje 7 ostatnich kopii.",
      "Ta sama kopia, zaszyfrowana, trafia poza serwer, do magazynu wskazanego przy wdrożeniu (np. Google Drive albo S3).",
      "Nieudana kopia jest zgłaszana do monitoringu.",
      "Cały serwer można odtworzyć z kopii na nowej maszynie. Odtworzenie da się przećwiczyć obok działającego systemu, bez wpływu na niego; dokumentacja zaleca taką próbę raz na kwartał.",
    ],
    link: { href: `${DEPLOY_DOCS}/eksploatacja/backup-i-rclone/`, text: "Kopie zapasowe w dokumentacji wdrożenia" },
  },
  {
    icon: KeyRound,
    title: "Logowanie",
    points: [
      "Kontem instytucji: Microsoft 365 (Entra ID), LDAP / Active Directory albo serwer logowania OpenID Connect (np. Keycloak). Do istniejącego konta można też logować się przez ORCID.",
      "Logowanie dwuskładnikowe (2FA) do kont z hasłem, od najbliższego wydania BPP: kod z aplikacji w telefonie, klucz sprzętowy FIDO2 (np. YubiKey) albo jednorazowy kod zapasowy. Każdy włącza je sam w swoim profilu.",
      "Przy logowaniu kontem Microsoft 365 lub OpenID Connect drugi składnik zapewnia dostawca kont uczelni, jeśli go wymaga.",
      "Blokada przy próbach odgadnięcia hasła.",
      "Automatyczne wylogowanie po bezczynności.",
      "Dziennik logowań.",
    ],
    link: { href: `${DOCS}/administrator/metody-logowania/`, text: "Metody logowania w dokumentacji" },
  },
  {
    icon: Users,
    title: "Uprawnienia",
    points: [
      "Uprawnienia nadaje się przez grupy, np. „wprowadzanie danych”, „generowanie raportów”, „zgłoszenia publikacji”, „administracja”.",
      "Ustawienia połączeń z PBN i innymi serwisami, razem z hasłami do nich, widzi i zmienia tylko administrator systemu.",
      "Hasła i klucze do tych serwisów są w bazie danych zaszyfrowane.",
    ],
    link: { href: `${DOCS}/administrator/grupy-uprawnien/`, text: "Grupy uprawnień w dokumentacji" },
  },
  {
    icon: History,
    title: "Historia zmian",
    points: [
      "Każdy rekord poprawiany w module redagowania (publikacje z autorami, autorzy, jednostki, słowniki, użytkownicy, ustawienia) ma historię wersji: kto, kiedy, co zmienił. Dwie wersje można porównać, a starszą przywrócić.",
      "Przy każdej wersji zapisuje się źródło zmiany: redagowanie, import, API lub asystent AI.",
      "Historia jest przechowywana bez limitu czasu. Hasła nie trafiają do historii.",
    ],
    link: { href: `${DOCS}/redaktor/wydawnictwa/#historia-zmian`, text: "Historia zmian publikacji w dokumentacji" },
  },
  {
    icon: Lock,
    title: "Połączenia i ochrona serwera",
    points: [
      "Tylko połączenia szyfrowane (HTTPS): darmowy certyfikat odnawiany automatycznie albo certyfikat uczelni.",
      "Zapora aplikacji WWW sprawdza każde zapytanie i odrzuca znane rodzaje ataków, zanim dotrą do systemu.",
      "Monitoring serwera z powiadomieniami oraz automatyczne zgłaszanie błędów aplikacji. Ze zgłoszeń błędów przed wysłaniem usuwane są hasła, adresy e-mail, adresy IP i numery PESEL.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Aktualizacje bezpieczeństwa",
    points: [
      "Poprawki bezpieczeństwa wychodzą w najnowszej wersji BPP.",
      "Każda wersja przed publikacją jest sprawdzana pod kątem znanych podatności. Proces wydania blokuje publikację wersji z krytyczną podatnością, dla której istnieje poprawka.",
      "Przed aktualizacją można zrobić próbę na kopii bazy, bez wpływu na działający system. Wersję można też przypiąć, żeby nic nie zmieniło się samo.",
      "Lukę bezpieczeństwa można zgłosić poufnie; zasady są w polityce bezpieczeństwa.",
    ],
    link: { href: `${DOCS}/bezpieczenstwo/polityka/`, text: "Polityka bezpieczeństwa BPP" },
  },
  {
    icon: Code,
    title: "Otwarty kod",
    points: [
      "Kod BPP i narzędzi wdrożeniowych jest publiczny (licencja MIT). Audyt może przeprowadzić dowolna firma, bez zgody producenta.",
    ],
    link: { href: "https://github.com/iplweb/bpp", text: "Kod źródłowy na GitHubie" },
  },
]

const DANE_OSOBOWE = [
  {
    kto: "Autorzy (pracownicy i współautorzy spoza uczelni)",
    co: "imiona, nazwisko, poprzednie nazwiska, tytuł lub stopień, ORCID i identyfikatory w PBN oraz innych bazach, jednostka, funkcja i okresy zatrudnienia, dyscypliny z wymiarem etatu. Opcjonalnie, jeśli uczelnia je wpisze: e-mail, telefon, strona WWW, zdjęcie, biogram.",
  },
  {
    kto: "Użytkownicy systemu",
    co: "login, imię i nazwisko, e-mail, dziennik logowań z adresem IP.",
  },
  {
    kto: "Osoby zgłaszające prace",
    co: "adres e-mail zgłaszającego i dołączone pliki.",
  },
]

const DLA_IT = [
  "Linux (zalecany Ubuntu) i Docker; wymagania sprzętowe policzy kalkulator na stronie Wymagania systemowe.",
  "HTTPS: Let's Encrypt z automatycznym odnawianiem albo własny certyfikat; uzupełnianie brakującego certyfikatu pośredniego.",
  "Zapora aplikacji WWW: ModSecurity z regułami OWASP CRS, w trybie blokowania.",
  "Logowanie: LDAP / Active Directory, Microsoft Entra ID, OpenID Connect (np. Keycloak), ORCID. MFA: po stronie dostawcy tożsamości (Entra ID, OpenID Connect), a dla logowania hasłem, LDAP i ORCID w BPP — TOTP i klucze FIDO2/WebAuthn (od najbliższego wydania). SAML (np. PIONIER.Id) — na życzenie.",
  "Kopie: co noc baza, pliki i konfiguracja; 7 kopii lokalnie, zaszyfrowana kopia zdalna (rclone crypt). Hasło do kopii zdalnej trzymajcie w menedżerze haseł instytucji, poza serwerem.",
  "Odtworzenie serwera z kopii zdalnej jedną procedurą; próba odtworzenia obok produkcji.",
  "Sekrety integracji (PBN, ORCID, DSpace i inne) szyfrowane w bazie danych.",
  "Obrazy skanowane przez Trivy przed publikacją; krytyczna podatność z dostępną poprawką blokuje wydanie.",
  "Przypinanie wersji i próba generalna aktualizacji na kopii produkcyjnej bazy.",
  "Monitoring: metryki serwera z alertami (Netdata), logi (Grafana), błędy aplikacji do GlitchTip (można go postawić u siebie), z usuwaniem danych osobowych.",
]

const linkClass = "font-medium text-primary hover:underline"

export default function BezpieczenstwoPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container mx-auto max-w-5xl px-4 py-12">
          <div className="mb-12 text-center">
            <h1 className="mb-6 text-4xl font-bold text-balance">Bezpieczeństwo i RODO</h1>
            <p className="mx-auto max-w-3xl text-xl text-muted-foreground text-pretty">
              BPP działa na Waszym serwerze. Poniżej: gdzie są dane, jak są chronione i jakie dane osobowe system
              przechowuje.
            </p>
          </div>

          <div className="mb-16 grid gap-6 md:grid-cols-2">
            {SECTIONS.map((section) => (
              <Card key={section.title}>
                <CardHeader>
                  <section.icon className="mb-2 h-8 w-8 text-primary" />
                  <CardTitle>{section.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <ul className="space-y-2">
                    {section.points.map((point) => (
                      <li key={point}><span aria-hidden="true">• </span>{point}</li>
                    ))}
                  </ul>
                  {section.link && (
                    <p>
                      <a href={section.link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {section.link.text} →
                      </a>
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <section id="rodo" className="mb-16 scroll-mt-24">
            <h2 className="mb-4 text-3xl font-bold text-balance">RODO: jakie dane osobowe są w BPP</h2>
            <dl className="divide-y rounded-lg border">
              {DANE_OSOBOWE.map((row) => (
                <div key={row.kto} className="grid gap-1 p-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
                  <dt className="font-medium">{row.kto}</dt>
                  <dd className="text-sm text-muted-foreground">{row.co}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 space-y-2 text-muted-foreground">
              <li>
                • Dla każdego autora można osobno wyłączyć pokazywanie w wyszukiwaniu, w indeksie autorów, w rankingu, na
                stronie jednostki i w API, a także publiczną stronę autora.
              </li>
              <li><span aria-hidden="true">• </span>Przy umowie serwisowej na Państwa życzenie zawieramy umowę powierzenia przetwarzania danych osobowych.</li>
            </ul>
          </section>

          <section id="dla-it" className="mb-16 scroll-mt-24">
            <h2 className="mb-4 text-3xl font-bold text-balance">Dla działu IT</h2>
            <details className="rounded-lg border p-4">
              <summary className="cursor-pointer font-medium">Szczegóły techniczne: narzędzia i konfiguracja</summary>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
                {DLA_IT.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </details>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link href="/wymagania" className={linkClass}>
                Wymagania systemowe →
              </Link>
              <a href={`${DEPLOY_DOCS}/`} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Dokumentacja wdrożenia →
              </a>
              <a href="https://github.com/iplweb/bpp-deploy" target="_blank" rel="noopener noreferrer" className={linkClass}>
                Narzędzia wdrożeniowe na GitHubie →
              </a>
            </p>
          </section>

          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <BookingLink>Umów rozmowę</BookingLink>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/przetargi">Wymagania do opisu zamówienia</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
