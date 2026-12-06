import {
  BarChart3,
  BookOpen,
  Database,
  FileText,
  Globe,
  Inbox,
  LayoutTemplate,
  Network,
  Sparkles,
  TrendingUp,
  Unlock,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

// Przegląd możliwości BPP. Każda kategoria ma kotwicę (`id`), więc można do niej
// linkować: /mozliwosci#zgloszenia. Wpisujemy tylko to, co faktycznie jest w BPP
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
}

export const odczytPdf: Nowosc = {
  title: "Odczyt danych publikacji z pliku PDF",
  description:
    "Wystarczy upuścić plik PDF z pracą. System odczyta tytuł, autorów z afiliacjami, DOI, czasopismo, streszczenie i słowa kluczowe, a gdy w pliku jest DOI, pozostałe dane uzupełni z CrossRef i PBN. Działa w importerze publikacji (plik można upuścić w dowolnym miejscu strony importera) oraz w formularzu „Zgłoś publikację”, gdzie PDF wypełnia puste pola i dołącza się do zgłoszenia jako załącznik. Odczytane dane redaktor przegląda przed zapisem; skanów bez warstwy tekstowej system nie odczyta.",
  technologia:
    "GROBID — otwarte oprogramowanie (licencja Apache 2.0), które rozpoznaje strukturę artykułów naukowych modelami uczenia maszynowego (CRF). Działa w osobnym kontenerze na serwerze uczelni: plik PDF nie jest wysyłany do żadnej zewnętrznej usługi, a do CrossRef trafia wyłącznie odczytany numer DOI.",
  uwagi:
    "Funkcja opcjonalna, włącza ją administrator. Potrzebuje ok. 3,5 GB dodatkowej pamięci RAM (w praktyce serwer z 12–16 GB). Dostępna od najbliższej wersji BPP.",
}

export const kreatorWygladu: Nowosc = {
  title: "Kreator wyglądu",
  description:
    "Kolory, czcionki, logo, menu, przyciski, kafle, stopka i grafika w tle w barwach uczelni, z podglądem na żywo na prawdziwych stronach bazy. Gotowe motywy na start, tryb ciemny, kontrola kontrastu według WCAG AA i historia zmian.",
  technologia:
    "Sass (dart-sass) — kreator buduje motyw z tych samych arkuszy stylów, z których powstaje standardowy wygląd BPP. Podgląd kompiluje przeglądarka administratora, a po kliknięciu „Zastosuj” serwer tworzy z nich zwykły plik CSS w osobnym, odizolowanym kontenerze (Node.js). Podgląd i wynik są identyczne.",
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
    id: "zgloszenia",
    icon: Inbox,
    title: "Zgłaszanie i obieg prac",
    description: "Uporządkowany proces przyjmowania publikacji do systemu",
    nowosci: [odczytPdf],
    details: [
      "Pracownicy zgłaszają swoje publikacje do systemu",
      "Wyznaczeni operatorzy weryfikują i wprowadzają dane",
      "Powiadomienia e-mail o nowych zgłoszeniach, zwrot zgłoszenia autorowi do poprawki",
      "Importer publikacji: dane z CrossRef (po DOI, także wiele DOI naraz), PBN, BibTeX, DSpace i stron WWW",
      "Uzupełnianie istniejącego rekordu danymi z CrossRef i PBN",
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
    details: [
      "Przekazywanie danych do Polskiej Bibliografii Naukowej (PBN)",
      "Kolejka wysyłki do PBN i porównanie danych BPP z PBN",
      "Sprawozdawczość do systemu POLON (MNiSW)",
      "Import z PubMed®, Web of Science®",
      "Import z baz CrossRef oraz repozytoriów DSpace",
      "Wysyłanie rekordów do repozytorium DSpace (wersje 7–9)",
      "Eksport do systemu Primo® firmy Ex Libris",
      "Wymiana danych przez protokół OAI-PMH",
      "Import i eksport danych w formacie BibTeX",
      "Publiczne REST API",
      "Import listy pracowników i jednostek z pliku XLSX",
    ],
  },
  {
    id: "sztuczna-inteligencja",
    icon: Sparkles,
    title: "Integracja ze sztuczną inteligencją",
    description: "Dostęp do bazy dla asystentów AI przez serwer MCP",
    nowosci: [
      {
        title: "Serwer BPP-MCP",
        description:
          "O dorobek uczelni zapytasz po polsku, a modele językowe mają własne drzwi do danych — natywny serwer MCP i otwarte API.",
        href: "/bpp-ai",
        linkLabel: "Poznaj BPP-AI",
      },
    ],
    details: [
      "Serwer BPP-MCP łączy bazę z asystentami AI (Claude, ChatGPT)",
      "Pytania o dorobek naukowy zadawane zwykłym językiem",
      "Zestawienia, tabele i wykresy bez gotowego raportu",
      "Połączenie przez publiczne API, wyłącznie do odczytu",
    ],
  },
  {
    id: "federacje",
    icon: Network,
    title: "Federacje i wiele instytucji",
    description: "Jedna instalacja dla wielu jednostek i uczelni",
    details: [
      "Obsługa wielu instytucji na jednej instalacji oprogramowania",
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
    title: "Automatyczna punktacja i ewaluacja",
    description: "Automatyczne naliczanie punktów na podstawie aktualnych list",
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
      "Punkty na podstawie list czasopism MNiSW",
      "Automatyczne uwzględnianie Impact Factor",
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
      "Przycisk dostępności UserWay, włączany w kreatorze wyglądu",
    ],
  },
]
