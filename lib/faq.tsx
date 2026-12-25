import type React from "react"
import Link from "next/link"
import { latRozwojuBpp, odmienLata } from "@/lib/staz"

const LINK = "font-medium text-primary underline underline-offset-2 hover:no-underline"

export const faqs: { question: string; answer: React.ReactNode }[] = [
  {
    question: "Czy pracownicy mogą sami dodawać swoje publikacje?",
    answer:
      "Pracownicy zgłaszają swoje prace do systemu, natomiast ich wprowadzaniem i weryfikacją zajmują się wyznaczeni operatorzy (np. pracownicy biblioteki). Dzięki temu dane pozostają spójne, ujednolicone i wolne od duplikatów — jedna praca współautorów nie trafia do bazy w kilku różnych wersjach.",
  },
  {
    question: "Czy system obsługuje logowanie instytucjonalne (Microsoft 365, OpenID, LDAP)?",
    answer:
      "Tak. Poza kontami lokalnymi system można zintegrować z logowaniem instytucjonalnym — m.in. Microsoft 365 (Entra ID), LDAP / Active Directory i OpenID Connect (np. Keycloak), a do istniejącego konta także ORCID. Logowanie przez SAML (np. PIONIER.Id) wdrażamy na życzenie.",
  },
  {
    question: "Skąd biorą się dane — czy trzeba wszystko wpisywać ręcznie?",
    answer:
      "Dużą część danych można zaimportować automatycznie — z PBN, baz Crossref i Web of Science (przy subskrypcji instytucji), repozytoriów DSpace, a także ze zgłoszeń pracowników. Ręczne wprowadzanie jest możliwe, ale nie jest jedyną drogą.",
  },
  {
    question: "Czy BPP współpracuje ze sztuczną inteligencją (AI)?",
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
    answer:
      "Nie. Jest jedna wersja BPP, na licencji MIT, z metrykami ewaluacyjnymi, wymianą danych z PBN i serwerem MCP dla asystentów AI. Płaci się za opiekę i pomoc, a nie za odblokowanie funkcji.",
  },
  {
    question: "BPP jest projektem jednoosobowym. Co, gdy Pana zabraknie?",
    answer: (
      <>
        Przez {latRozwojuBpp()} {odmienLata(latRozwojuBpp())} mnie nie zabrakło. A gdyby kiedyś tak się stało: BPP jest projektem otwartym, kod i
        dokumentacja są publiczne, a system stoi na Waszym serwerze. Nadal działa i może się nim zająć każdy programista
        Django. Warto zadać to samo pytanie innym dostawcom: co z zamkniętym systemem i danymi w cudzej chmurze, gdy
        producent zbankrutuje albo wycofa produkt?
      </>
    ),
  },
  {
    question: "Czy jedna instalacja obsłuży kilka jednostek lub uczelni?",
    answer:
      "Tak. Mechanizm federacji pozwala obsługiwać wiele instytucji na jednej instalacji oprogramowania, co upraszcza utrzymanie i obniża koszty dla grup jednostek.",
  },
  {
    question: "Gdzie przechowywane są dane? Czy to usługa w chmurze?",
    answer:
      "BPP instalujecie na własnym serwerze lub na wskazanym przez Was hostingu. Macie pełną kontrolę nad danymi — to nie jest zamknięta usługa typu SaaS.",
  },
  {
    question: "Czy system liczy punkty i wspiera ewaluację?",
    answer:
      "Tak. System automatycznie nalicza punkty na podstawie aktualnych list ministerialnych, analizuje sloty i pomaga przygotować dane do ewaluacji jednostki.",
  },
  {
    question: "Czy potrzebujemy własnego działu IT, żeby utrzymać system?",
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
    answer: (
      <>
        Tak — na stronie{" "}
        <Link href="/demo" className={LINK}>
          Demo
        </Link>{" "}
        można wypróbować system albo zamówić serwis demonstracyjny.
      </>
    ),
  },
  {
    question: "Jak opisać zamówienie w przetargu lub we wniosku?",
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
