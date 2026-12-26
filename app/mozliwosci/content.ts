import {
  Archive,
  BarChart3,
  BookOpen,
  Database,
  FileUp,
  FileText,
  Globe,
  Inbox,
  LayoutTemplate,
  Network,
  PencilLine,
  Sparkles,
  TrendingUp,
  Unlock,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

// Przegląd możliwości BPP. Każda kategoria ma kotwicę (`id`), więc można do niej
// linkować: /mozliwosci#import-pdf. Wpisujemy tylko to, co faktycznie jest w BPP
// (dokumentacja: github.com/iplweb/bpp, katalog docs/).

export interface Nowosc {
  title: string
  description: string
  /** Jakiej technologii używa funkcja — krótko, zrozumiale dla uczelni. */
  technologia?: string
  /** Wymagania, dostępność, zastrzeżenia. */
  uwagi?: string
  href?: string
  linkLabel?: string
}

export interface Kategoria {
  id: string
  icon: LucideIcon
  title: string
  description: string
  nowosci?: Nowosc[]
  details: string[]
  link?: { href: string; label: string }
}

export const odczytPdf: Nowosc = {
  title: "Import publikacji z pliku PDF",
  description:
    "Autor przeciąga plik PDF z pracą na stronę i zatwierdza — to wszystko. System sam odczyta tytuł, autorów z afiliacjami, DOI, czasopismo, streszczenie i słowa kluczowe, a brakujące dane uzupełni z Crossref i PBN. Nie trzeba niczego przepisywać ręcznie.",
  technologia: "uczenie maszynowe (GROBID)",
  href: "/odczyt-pdf",
  linkLabel: "Więcej o imporcie z PDF",
}

export const kreatorWygladu: Nowosc = {
  title: "Kreator wyglądu",
  description:
    "Kolory, czcionki, logo, menu, przyciski, kafle, stopka i grafika w tle w barwach uczelni, z podglądem na żywo na prawdziwych stronach bazy. Gotowe motywy na start, tryb ciemny, kontrola kontrastu według WCAG AA i historia zmian.",
  href: "/kreator-wygladu",
  linkLabel: "Więcej o kreatorze",
}

export const kategorie: Kategoria[] = [
  {
    id: "katalogowanie",
    icon: BookOpen,
    title: "Katalogowanie publikacji",
    description: "Dokumentowanie różnego typu publikacji pracowników uczelni",
    details: [
      "Książki naukowe i rozdziały w książkach",
      "Artykuły w czasopismach naukowych i popularnonaukowych",
      "Materiały konferencyjne indeksowane w bazach",
      "Doniesienia, streszczenia, referaty, komunikaty",
      "Postery, recenzje, tłumaczenia, mapy",
      "Patenty",
      "Wyszukiwanie duplikatów publikacji, autorów i źródeł oraz ich scalanie",
      "Hurtowe przenoszenie prac między źródłami i jednostkami",
    ],
  },
  {
    id: "redagowanie",
    icon: PencilLine,
    title: "Redagowanie",
    description: "Moduł dla bibliotekarzy i redaktorów bazy: wprowadzanie, poprawianie i porządkowanie rekordów",
    details: [
      "Jedno pole wyszukiwania dla publikacji, autorów, jednostek, źródeł i ustawień — także po DOI, ISBN i identyfikatorze PBN",
      "Formularze podzielone na zakładki: opis, autorzy, punktacja i ewaluacja, identyfikatory, streszczenia, granty, pliki",
      "Dodawanie prac po DOI, z PBN albo z wpisu BibTeX — bez przepisywania opisu",
      "Uzupełnianie istniejących rekordów danymi z Crossref i PBN, z porównaniem pole po polu przed zapisem",
      "Historia zmian każdego rekordu: kto, kiedy i co zmienił, porównanie wersji i przywrócenie starszej",
      "Kosz: przeniesioną do niego publikację można przywrócić",
      "Wskazywanie prawdopodobnych duplikatów publikacji",
      "Uprawnienia przez grupy, np. „wprowadzanie danych”",
    ],
    link: {
      href: "https://iplweb.github.io/bpp/redaktor/wydawnictwa/",
      label: "Redagowanie w dokumentacji",
    },
  },
  {
    id: "import-pdf",
    icon: FileUp,
    title: "Import publikacji z pliku PDF",
    description: "Przeciągnij plik — dane pracy wpiszą się same",
    nowosci: [odczytPdf],
    details: [
      "Wystarczy przeciągnąć plik PDF na stronę — bez przepisywania danych",
      "Odczytywane: tytuł, autorzy z afiliacjami, DOI, czasopismo, streszczenie, słowa kluczowe",
      "Gdy w pliku jest DOI, dane są uzupełniane i porównywane z Crossref i PBN",
      "Działa w importerze publikacji i w formularzu „Zgłoś publikację”",
      "Plik PDF dołączany jest do zgłoszenia pracy",
    ],
  },
  {
    id: "zgloszenia",
    icon: Inbox,
    title: "Zgłaszanie i obieg prac",
    description: "Uporządkowany proces przyjmowania publikacji do systemu",
    details: [
      "Pracownicy zgłaszają swoje publikacje do systemu",
      "Wyznaczeni operatorzy weryfikują i wprowadzają dane",
      "Powiadomienia e-mail o nowych zgłoszeniach, zwrot zgłoszenia autorowi do poprawki",
      "Importer publikacji: dane z Crossref (po DOI, także wiele DOI naraz), PBN, BibTeX, DSpace i stron WWW",
      "Import z dwóch źródeł naraz: system pobiera dane z Crossref i z PBN, porównuje je i scala w jeden kompletny rekord",
      "Uzupełnianie istniejącego rekordu danymi z Crossref i PBN",
      "Spójne, ujednolicone dane bez duplikatów",
      "Jedna praca współautorów rejestrowana tylko raz",
    ],
  },
  {
    id: "wykazy-dorobku",
    icon: FileText,
    title: "Wykazy dorobku naukowego",
    description: "Tworzenie profesjonalnych wykazów dla różnych celów",
    details: [
      "Wykazy przy staraniu się o awans",
      "Dokumentacja do konkursów i grantów",
      "Raporty dla jednostek administracyjnych",
      "Dokumentacja dla władz uczelni",
      "Lista własnych publikacji do pobrania jako plik Word lub Excel",
      "Eksport publikacji autora w formatach BibTeX i RIS",
      "Publiczna strona autora — część danych autor uzupełnia sam",
    ],
  },
  {
    id: "integracje",
    icon: Database,
    title: "Integracje zewnętrzne",
    description: "Wymiana danych z krajowymi i międzynarodowymi systemami",
    nowosci: [
      {
        title: "Interoperacyjność z euroCRIS",
        description:
          "Eksport dorobku w standardzie CERIF-XML według wytycznych OpenAIRE dla systemów CRIS, a także ewidencja projektów i grantów.",
        href: "/bpp-cris",
        linkLabel: "Zobacz BPP-CRIS",
      },
    ],
    link: { href: "/harmonogram#migracja", label: "Migracja danych z dotychczasowego systemu" },
    details: [
      "Przekazywanie danych do Polskiej Bibliografii Naukowej (PBN)",
      "Kolejka wysyłki do PBN i porównanie danych BPP z PBN",
      "Import danych z POL-on (dyscypliny, wymiar etatu, liczba N) i raport kompletności danych wymaganych w POL-on",
      "Import z PubMed® oraz z Web of Science® (wymaga subskrypcji instytucji)",
      "Import z Crossref i PBN z porównaniem i scaleniem danych z obu źródeł",
      "Import z repozytoriów DSpace",
      "Wysyłanie rekordów do repozytorium DSpace (wersje 7–10)",
      "Eksport do systemu Primo® firmy Ex Libris",
      "Wymiana danych przez protokół OAI-PMH",
      "Import i eksport danych w formacie BibTeX",
      "Publiczne REST API",
      "Import listy pracowników i jednostek z pliku XLSX",
    ],
  },
  {
    id: "dspace",
    icon: Archive,
    title: "Współpraca z repozytorium DSpace",
    description: "BPP i repozytorium uczelni uzupełniają się: każde robi to, w czym jest lepsze",
    nowosci: [
      {
        title: "Bibliografia czy repozytorium? Jedno i drugie",
        description:
          "Ich funkcje są zbliżone tylko teoretycznie. Repozytorium lepiej przechowuje i udostępnia pełne teksty, daje im trwałe adresy i widoczność w otwartym dostępie. BPP lepiej radzi sobie ze sprawozdawczością: punkty i sloty, dyscypliny, oświadczenia, PBN, raporty dla władz uczelni. Opis pracy wpisujesz raz, w BPP, a do repozytorium trafia sam.",
        href: "https://iplweb.github.io/bpp/redaktor/eksportowanie-do-dspace/",
        linkLabel: "Eksportowanie do DSpace w dokumentacji",
      },
    ],
    details: [
      "Wysyłanie prac do DSpace w wersjach 7–10: pojedynczo albo do 2000 naraz w tle",
      "Razem z opisem trafiają tam jawne pliki z pełnym tekstem",
      "Kolekcja dobierana według rodzaju pracy, pola opisu według ustawień uczelni",
      "Ponowna wysyłka poprawia rekord w repozytorium, zamiast tworzyć drugi",
      "Praca przeniesiona do kosza w BPP jest wycofywana z repozytorium",
      "Import prac z DSpace do BPP",
      "Odnośniki do repozytorium na stronach prac, także tych dodanych tam bez udziału BPP",
      "W instalacji federacyjnej każda uczelnia ma własne repozytorium i ustawienia",
    ],
    link: {
      href: "https://iplweb.github.io/bpp/administrator/integracja-dspace/",
      label: "Integracja z DSpace: konfiguracja",
    },
  },
  {
    id: "sztuczna-inteligencja",
    icon: Sparkles,
    title: "Sztuczna inteligencja",
    description: "Wyszukiwanie własnymi słowami w BPP i serwer MCP dla asystentów AI",
    nowosci: [
      {
        title: "Wyszukiwanie własnymi słowami (AI)",
        description:
          "Redaktor pisze pytanie po polsku, a BPP zamienia je na zapytanie do bazy i pokazuje listę prac, ranking autorów albo tabelę. Zapytanie widać nad wynikami i można je poprawić.",
        href: "/wyszukiwanie-ai",
        linkLabel: "Przykłady pytań i odpowiedzi",
      },
      {
        title: "Rozmowa z bazą (AI)",
        description:
          "Czat w BPP, w wersji beta. Dopytuje, o którą osobę chodzi, pokazuje prace i zawęża wynik kolejnymi wiadomościami.",
        href: "/rozmowa-z-baza",
        linkLabel: "Jak wygląda rozmowa",
      },
      {
        title: "Serwer BPP-MCP",
        description:
          "Podłącza bibliografię do asystenta AI, którego już używasz, np. Claude lub ChatGPT.",
        href: "/bpp-ai",
        linkLabel: "Jak podłączyć asystenta",
      },
    ],
    details: [
      "Serwer BPP-MCP łączy bazę z asystentami AI (Claude, ChatGPT)",
      "Pytania o dorobek naukowy zadawane zwykłym językiem, w BPP albo w asystencie",
      "Zestawienia, tabele i wykresy bez gotowego raportu",
      "Połączenie przez API: odczyt, a po włączeniu przez administratora także redagowanie prac",
    ],
  },
  {
    id: "federacje",
    icon: Network,
    title: "Federacje i wiele instytucji",
    description: "Jedna instalacja dla wielu jednostek i uczelni",
    nowosci: [
      {
        title: "Wspólny system, wspólne koszty",
        description:
          "Zamiast kilku serwerów, wdrożeń i umów na opiekę jest jeden system, a koszty dzielicie między siebie. To dobre rozwiązanie dla uczelni, które rozsądnie gospodarują swoim budżetem i wolą wydać go na naukę i kształcenie niż na kilka kopii tego samego oprogramowania.",
        href: "https://iplweb.github.io/bpp-deploy/konfiguracja/multi-host/",
        linkLabel: "Instalacja dla wielu uczelni w dokumentacji",
      },
    ],
    details: [
      "Obsługa wielu instytucji na jednej instalacji oprogramowania",
      "Każda uczelnia ma własny adres, logo i osobne połączenie z PBN",
      "Wspólna infrastruktura przy zachowaniu odrębności danych",
      "Niższe koszty utrzymania dla grup instytucji",
    ],
  },
  {
    id: "open-access",
    icon: Unlock,
    title: "Open Access",
    description: "Klasyfikacja i monitorowanie otwartego dostępu",
    details: [
      "Automatyczna klasyfikacja statusu Open Access publikacji",
      "Monitorowanie udziału publikacji w otwartym dostępie",
      "Wsparcie raportowania wymogów otwartej nauki",
      "Wersja tekstu, licencja i data udostępnienia — także jako warunki wyszukiwania",
    ],
  },
  {
    id: "raporty",
    icon: BarChart3,
    title: "Raporty i analizy",
    description: "Zaawansowane możliwości raportowania i analiz",
    nowosci: [
      {
        title: "Metryki ewaluacyjne",
        description:
          "Punkty i sloty każdego autora w każdej dyscyplinie, optymalizacja wyboru prac i zestawienia PDF dla kierowników jednostek.",
        href: "/metryki-ewaluacyjne",
        linkLabel: "Zobacz metryki",
      },
    ],
    details: [
      "Raporty przekrojowe dla dowolnych zapytań",
      "Raporty dla wydziałów, instytucji, zakładów",
      "Indywidualne raporty dla autorów",
      "Tworzenie rankingów pracowników",
      "Analizy dorobku naukowego",
      "Wyniki do pobrania jako pliki Word i Excel",
      "Tabela krzyżowa: zestawienie wyników wyszukiwania w jednej tabeli",
      "Sieć powiązań współautorów",
    ],
  },
  {
    id: "punktacja",
    icon: TrendingUp,
    title: "Automatyczna punktacja",
    description: "Automatyczne naliczanie punktów na podstawie aktualnych list",
    details: [
      "Punkty na podstawie list czasopism MNiSW",
      "Aktualizacja punktacji zgodnie z przepisami",
      "Historia zmian punktacji",
      "Sloty liczone przy zapisie pracy",
      "Oświadczenia autorów o dyscyplinie i ich wysyłka do PBN",
      "Import danych z POL-on i liczba N",
      "Wyszukiwanie rozbieżności dyscyplin",
    ],
  },
  {
    id: "dostep-webowy",
    icon: Globe,
    title: "Dostęp webowy",
    description: "Pełny dostęp przez przeglądarkę internetową",
    details: [
      "Interfejs przyjazny użytkownikowi",
      "Obsługa wszystkich nowoczesnych przeglądarek",
      "Kompatybilność z urządzeniami mobilnymi",
      "Dostęp z systemów iOS i Android",
      "Logowanie loginem i hasłem, przez LDAP / Active Directory, Keycloak i inne serwery OpenID Connect, Microsoft 365 / Entra ID oraz ORCID",
      "Widget z najnowszymi publikacjami autora lub jednostki na stronie WWW uczelni",
    ],
  },
  {
    id: "interfejs",
    icon: LayoutTemplate,
    title: "Interfejs użytkownika",
    description:
      "Interfejs oprogramowania został przygotowany tak, aby być maksymalnie przyjaznym i czystym dla użytkownika końcowego",
    nowosci: [kreatorWygladu],
    details: [
      "Intuicyjna nawigacja i przejrzyste formularze ułatwiają codzienną pracę z systemem",
      "Konfigurowalny, dostosowany do potrzeb uczelni",
      "Profesjonalny, spełnia standardy akademickie",
      "Szybkie wyszukiwanie spod klawisza „/” i wyszukiwanie precyzyjne z zapisywanymi formularzami",
      "Panel „Ułatwienia dostępu”: wysoki kontrast, większy tekst, odstępy, czytelna czcionka, wyłączenie animacji",
      "Domyślny wygląd projektowany według WCAG 2.2 AA, z automatycznym testem przy każdej zmianie",
    ],
    link: { href: "/kreator-wygladu#dostepnosc", label: "Dostępność i WCAG" },
  },
]
