import type React from "react"
import Link from "next/link"
import { latRozwojuBpp, odmienLata } from "@/lib/staz"

const LINK = "font-medium text-primary underline underline-offset-2 hover:no-underline"

const DOCS = "https://iplweb.github.io/bpp"
const DEPLOY = "https://iplweb.github.io/bpp-deploy"

type Odnosnik = [nazwa: string, href: string]

/** `docs`: odnośniki do dokumentacji pokazywane pod odpowiedzią. */
export const faqs: { question: string; answer: React.ReactNode; docs: Odnosnik[] }[] = [
  {
    question: "Czy pracownicy mogą sami dodawać swoje publikacje?",
    docs: [["Jak zgłosić publikację (dla pracownika)", `${DOCS}/uzytkownik/zgloszenie-publikacji/`], ["Obsługa zgłoszeń (dla biblioteki)", `${DOCS}/redaktor/obsluga-zgloszen/`]],
    answer:
      "Pracownicy zgłaszają swoje prace do systemu, natomiast ich wprowadzaniem i weryfikacją zajmują się wyznaczeni operatorzy (np. pracownicy biblioteki). Dzięki temu dane pozostają spójne, ujednolicone i wolne od duplikatów — jedna praca współautorów nie trafia do bazy w kilku różnych wersjach.",
  },
  {
    question: "Czy system obsługuje logowanie instytucjonalne (Microsoft 365, OpenID, LDAP)?",
    docs: [["Metody logowania i 2FA", `${DOCS}/administrator/metody-logowania/`]],
    answer:
      "Tak. Poza kontami lokalnymi system można zintegrować z logowaniem instytucjonalnym — m.in. Microsoft 365 (Entra ID), LDAP / Active Directory i OpenID Connect (np. Keycloak), a do istniejącego konta także ORCID. Logowanie przez SAML (np. PIONIER.Id) wdrażamy na życzenie.",
  },
  {
    question: "Skąd biorą się dane — czy trzeba wszystko wpisywać ręcznie?",
    docs: [["Importer publikacji", `${DOCS}/redaktor/importer-publikacji/`], ["Import z PBN", `${DOCS}/redaktor/pbn-wysylka-i-synchronizacja/`], ["Integracja z API POL-on", `${DOCS}/administrator/integracja-polon-api/`]],
    answer:
      "Dużą część danych można zaimportować automatycznie — z PBN, baz Crossref i Web of Science (przy subskrypcji instytucji), repozytoriów DSpace, a także ze zgłoszeń pracowników. Ręczne wprowadzanie jest możliwe, ale nie jest jedyną drogą.",
  },
  {
    question: "Czy BPP współpracuje ze sztuczną inteligencją (AI)?",
    docs: [["Bibliografia w asystencie AI", `${DOCS}/uzytkownik/asystent-ai/`]],
    answer: (
      <>
        Tak, na dwa sposoby. Pierwszy to{" "}
        <Link href="/wyszukiwanie-ai" className={LINK}>
          wyszukiwanie AI
        </Link>{" "}
        w samym BPP: redaktor pisze pytanie po polsku i dostaje zwykłe wyniki wyszukiwania. Drugi to serwer{" "}
        <strong>BPP-MCP</strong>, który podłącza bazę do asystenta AI — np. Claude lub ChatGPT — dzięki czemu o
        dorobek naukowy można pytać zwykłym językiem i otrzymywać zestawienia oraz wykresy tam, gdzie nie ma gotowego
        raportu. Asystent łączy się z bazą przez publiczne API, na Twoim koncie i z Twoimi uprawnieniami. Domyślnie
        tylko czyta dane; redagowanie prac przez asystenta administrator może włączyć osobno, a każda taka zmiana trafia
        do historii rekordu i można ją cofnąć. Szczegóły opisujemy na stronie{" "}
        <Link
          href="/bpp-ai"
          className="font-medium text-primary underline underline-offset-2 hover:no-underline"
        >
          Asystent AI w BPP
        </Link>
        .
      </>
    ),
  },
  {
    question: "Czy darmowe BPP jest okrojone?",
    docs: [["Dokumentacja wszystkich funkcji", `${DOCS}/`], ["Kod źródłowy", `https://github.com/iplweb/bpp`]],
    answer:
      "Nie. Jest jedna wersja BPP, na licencji MIT, z metrykami ewaluacyjnymi, wymianą danych z PBN i serwerem MCP dla asystentów AI. Płaci się za opiekę i pomoc, a nie za odblokowanie funkcji.",
  },
  {
    question: "BPP jest projektem jednoosobowym. Co, gdy Pana zabraknie?",
    docs: [["Jak rozwijać projekt (dla programistów)", `${DOCS}/deweloper/`], ["Kod źródłowy", `https://github.com/iplweb/bpp`]],
    answer: (
      <>
        Przez {latRozwojuBpp()} {odmienLata(latRozwojuBpp())} mnie nie zabrakło. A gdyby kiedyś tak się stało: BPP jest projektem otwartym, kod i
        dokumentacja są publiczne, a system stoi na Waszym serwerze. Nadal działa i może się nim zająć każdy programista
        Django. Warto zadać to samo pytanie innym dostawcom: co z zamkniętym systemem i danymi w cudzej chmurze, gdy
        producent zbankrutuje albo wycofa produkt?
        <br />
        <br />
        Uczelnie mogą też zawiązać konsorcjum i wspólnie utrzymywać BPP. Licencja MIT na to pozwala, a rozwijanie
        oprogramowania z pomocą sztucznej inteligencji nie jest już dziś tak trudne ani tak drogie jak kiedyś.
      </>
    ),
  },
  {
    question: "Czy jedna instalacja obsłuży kilka jednostek lub uczelni?",
    docs: [["Uczelnia i jej ustawienia", `${DOCS}/redaktor/uczelnia/`], ["Instalacja dla wielu uczelni", `${DEPLOY}/konfiguracja/multi-host/`]],
    answer:
      "Tak. Mechanizm federacji pozwala obsługiwać wiele instytucji na jednej instalacji oprogramowania, co upraszcza utrzymanie i obniża koszty dla grup jednostek.",
  },
  {
    question: "Gdzie przechowywane są dane? Czy to usługa w chmurze?",
    docs: [["Kopie zapasowe", `${DEPLOY}/eksploatacja/backup-i-rclone/`]],
    answer:
      "BPP instalujecie na własnym serwerze lub na wskazanym przez Was hostingu. Macie pełną kontrolę nad danymi — to nie jest zamknięta usługa typu SaaS.",
  },
  {
    question: "Czy system liczy punkty i wspiera ewaluację?",
    docs: [["Metryki ewaluacyjne", `${DOCS}/redaktor/metryki-ewaluacyjne/`], ["Optymalizacja ewaluacji", `${DOCS}/redaktor/optymalizacja-ewaluacji/`], ["Liczba N: najczęstsze pytania", `${DOCS}/redaktor/liczba-n-faq/`]],
    answer:
      "Tak. System automatycznie nalicza punkty na podstawie aktualnych list ministerialnych, analizuje sloty i pomaga przygotować dane do ewaluacji jednostki.",
  },
  {
    question: "Czy potrzebujemy własnego działu IT, żeby utrzymać system?",
    docs: [["Dokumentacja wdrożenia", `${DEPLOY}/`]],
    answer: (
      <>
        BPP można wdrożyć samodzielnie — jest oprogramowaniem open source, a proces instalacji ułatwia narzędzie{" "}
        <a
          href="https://github.com/iplweb/bpp-deploy"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary underline underline-offset-2 hover:no-underline"
        >
          bpp-deploy
        </a>{" "}
        wraz z{" "}
        <a
          href="https://iplweb.github.io/bpp-deploy/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary underline underline-offset-2 hover:no-underline"
        >
          pełną dokumentacją wdrożenia
        </a>
        . Dostępne jest też komercyjne wsparcie wdrożeniowe i utrzymaniowe.
      </>
    ),
  },
  {
    question: "Czy dane publikacji można wczytać z pliku PDF?",
    docs: [["Odczyt danych z plików PDF", `${DOCS}/administrator/odczyt-pdf-grobid/`], ["Importer publikacji", `${DOCS}/redaktor/importer-publikacji/`]],
    answer: (
      <>
        Tak. Autor przeciąga plik PDF z pracą na stronę, a system sam odczyta tytuł, autorów z afiliacjami, DOI,
        czasopismo, streszczenie i słowa kluczowe, a brakujące dane uzupełni z Crossref i PBN. Szczegóły w sekcji{" "}
        <Link href="/odczyt-pdf" className={LINK}>
          Import publikacji z pliku PDF
        </Link>
        .
      </>
    ),
  },
  {
    question: "Ile kosztuje BPP?",
    docs: [["Dokumentacja wdrożenia (instalacja we własnym zakresie)", `${DEPLOY}/`]],
    answer: (
      <>
        Samo oprogramowanie jest bezpłatne (licencja MIT). Płaci się za wdrożenie, opiekę i pomoc — przykładowe warianty
        opisujemy na stronie{" "}
        <Link href="/cennik" className={LINK}>
          Cennik
        </Link>
        .
      </>
    ),
  },
  {
    question: "Jak przebiega wdrożenie?",
    docs: [["Pierwsze uruchomienie", `${DOCS}/administrator/pierwsze-uruchomienie/`], ["Pierwszy miesiąc z BPP", `${DOCS}/redaktor/pierwszy-miesiac/`]],
    answer: (
      <>
        Krok po kroku — od rozmowy i umowy, przez serwer, instalację i przeniesienie danych, po PBN, szkolenia i
        uruchomienie. Opis, co robimy my, a co przygotowuje instytucja:{" "}
        <Link href="/harmonogram" className={LINK}>
          Harmonogram wdrożenia
        </Link>
        .
      </>
    ),
  },
  {
    question: "Czy można wypróbować system przed decyzją?",
    docs: [["Instalacja BPP: Windows, Linux, maszyna wirtualna", `https://bpp.iplweb.pl/zrodla`]],
    answer: (
      <>
        Tak — na stronie{" "}
        <Link href="/demo" className={LINK}>
          Demo
        </Link>{" "}
        można zamówić serwis demonstracyjny albo pobrać gotową maszynę wirtualną i postawić demo samodzielnie.
      </>
    ),
  },
  {
    question: "Jak opisać zamówienie w przetargu lub we wniosku?",
    docs: [["Dokumentacja funkcji BPP", `${DOCS}/`]],
    answer: (
      <>
        Wzór opisu zamówienia, kryteria oceny i fragmenty do wniosków grantowych są na stronie{" "}
        <Link href="/przetargi" className={LINK}>
          Przetargi i wnioski
        </Link>
        .
      </>
    ),
  },
]
