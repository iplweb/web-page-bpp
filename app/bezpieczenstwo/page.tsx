import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import { Code, DatabaseBackup, History, KeyRound, Lock, Server, ShieldCheck, Smartphone, Ticket, Usb, Users } from "lucide-react"
import { BookingLink } from "@/components/booking-link"
import { Navigation } from "@/components/navigation"
import { Zakladki } from "@/components/zakladki"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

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

type Sekcja = { icon: LucideIcon; title: string; points: string[]; link?: { href: string; text: string } }

const DRUGI_SKLADNIK = [
  { icon: Usb, title: "Klucz sprzętowy", text: "FIDO2 / WebAuthn, np. YubiKey. Nie da się nim zalogować na podrobionej stronie. Do konta można dodać kilka kluczy." },
  { icon: Smartphone, title: "Kod z aplikacji", text: "Sześć cyfr z aplikacji w telefonie (TOTP), zmienianych co pół minuty. Działa bez zasięgu." },
  { icon: Ticket, title: "Kod zapasowy", text: "Jednorazowe kody na wypadek zgubienia telefonu lub klucza." },
]

const DANE: Sekcja[] = [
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
]

const LOGOWANIE: Sekcja =
  {
    icon: KeyRound,
    title: "Logowanie",
    points: [
      "Kontem instytucji: Microsoft 365 (Entra ID), LDAP / Active Directory albo serwer logowania OpenID Connect (np. Keycloak). Do istniejącego konta można też logować się przez ORCID.",
      "Blokada przy próbach odgadnięcia hasła.",
      "Automatyczne wylogowanie po bezczynności.",
      "Dziennik logowań.",
    ],
    link: { href: `${DOCS}/administrator/metody-logowania/`, text: "Metody logowania w dokumentacji" },
  }

const OCHRONA: Sekcja[] = [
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
  "Logowanie: LDAP / Active Directory, Microsoft Entra ID, OpenID Connect (np. Keycloak), ORCID. MFA: po stronie dostawcy tożsamości (Entra ID, OpenID Connect), a dla logowania hasłem, LDAP i ORCID w BPP — TOTP i klucze FIDO2/WebAuthn. SAML (np. PIONIER.Id) — na życzenie.",
  "Kopie: co noc baza, pliki i konfiguracja; 7 kopii lokalnie, zaszyfrowana kopia zdalna (rclone crypt). Hasło do kopii zdalnej trzymajcie w menedżerze haseł instytucji, poza serwerem.",
  "Odtworzenie serwera z kopii zdalnej jedną procedurą; próba odtworzenia obok produkcji.",
  "Sekrety integracji (PBN, ORCID, DSpace i inne) szyfrowane w bazie danych.",
  "Obrazy skanowane przez Trivy przed publikacją; krytyczna podatność z dostępną poprawką blokuje wydanie.",
  "Przypinanie wersji i próba generalna aktualizacji na kopii produkcyjnej bazy.",
  "Monitoring: metryki serwera z alertami (Netdata), logi (Grafana), błędy aplikacji do GlitchTip (można go postawić u siebie), z usuwaniem danych osobowych.",
]

const linkClass = "font-medium text-primary hover:underline"

function Sekcje({ sekcje }: { sekcje: Sekcja[] }) {
  return (
    <div className="grid gap-x-14 gap-y-12 md:grid-cols-2">
      {sekcje.map(({ icon: Icon, title, points, link }) => (
        <div key={title}>
          <span className="znak">
            <Icon aria-hidden="true" />
          </span>
          <h3 className="mb-2 mt-4">{title}</h3>
          <ul className="kwadraty">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {link && (
            <a href={link.href} target="_blank" rel="noopener noreferrer" className="odsylacz mt-3 inline-block">
              {link.text}
            </a>
          )}
        </div>
      ))}
    </div>
  )
}

export default function BezpieczenstwoPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container pb-24">
          <div className="pas">
            <h1>Bezpieczeństwo i RODO</h1>
            <p>
              BPP działa na Waszym serwerze. Poniżej: gdzie są dane, jak są chronione i jakie dane osobowe system
              przechowuje.
            </p>
          </div>

          <Zakladki />

          <section id="dane" className="mb-20">
            <h2 className="mb-10">Dane i kopie zapasowe</h2>
            <Sekcje sekcje={DANE} />
          </section>

          <section id="logowanie-2fa" className="pasmo">
            <h2>Logowanie dwuskładnikowe (2FA) i klucze sprzętowe</h2>
            <p>
              Samo hasło to za mało: można je podejrzeć albo wyłudzić. Do kont z hasłem BPP dokłada drugi składnik.
            </p>
            <ul className="mt-10 grid gap-10 md:grid-cols-3">
              {DRUGI_SKLADNIK.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <span className="znak">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3 className="mt-4">{title}</h3>
                  <p className="mt-1">{text}</p>
                </li>
              ))}
            </ul>
            <ul className="kwadraty mt-10">
              <li>Każdy włącza 2FA sam, w swoim profilu.</li>
              <li>Administrator może wymagać 2FA od wybranych kont albo od wszystkich, którzy logują się hasłem.</li>
              <li>
                Przy logowaniu kontem Microsoft 365 lub OpenID Connect drugi składnik zapewnia dostawca kont uczelni,
                jeśli go wymaga.
              </li>
            </ul>
            <h3 className="mt-12 text-2xl">Konto instytucji i ochrona logowania</h3>
            <ul className="kwadraty mt-3">
              {LOGOWANIE.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {LOGOWANIE.link && (
              <a href={LOGOWANIE.link.href} target="_blank" rel="noopener noreferrer" className="odsylacz mt-5 inline-block">
                {LOGOWANIE.link.text}
              </a>
            )}
          </section>

          <section id="ochrona" className="mb-20">
            <h2 className="mb-10">Ochrona i aktualizacje</h2>
            <Sekcje sekcje={OCHRONA} />
          </section>

          <section id="rodo" className="mb-16">
            <h2 className="mb-4">RODO: jakie dane osobowe są w BPP</h2>
            <dl className="divide-y border">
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

          <section id="dla-it" className="mb-16">
            <h2 className="mb-4">Dla działu IT</h2>
            <details className="border p-4">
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

          <div className="flex flex-wrap gap-3">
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
