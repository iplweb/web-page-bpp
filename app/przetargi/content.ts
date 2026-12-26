// Tenders page: help for people who write a contract description or a grant
// application for a publication bibliography system. Same mechanics as on
// dspace.iplweb.pl/przetargi.

// The model description of the contract is a template the reader fills in on the
// page. `{id}` in a text is replaced with the value of field `id`; an empty field
// prints as "[hint]", so the copied text shows what is still missing.
// `when` keeps an item or block only if a yes/no field is on ("migration") or a
// choice field has a given value ("server=Zamawiający").
// Requirements are described by function, never by product name.

export type OpzField = {
  id: string
  label: string
  kind: "text" | "choice" | "toggle"
  hint?: string
  options?: string[]
  initial?: string | boolean
  when?: string
  /** Link next to the label, e.g. to the requirements calculator. */
  link?: { href: string; text: string }
}

export type OpzItem = { text: string; when?: string }
export type OpzBlock = { title: string; items: OpzItem[]; when?: string }

export const OPZ_TITLE =
  "Opis przedmiotu zamówienia: wdrożenie i utrzymanie systemu do ewidencji publikacji pracowników"

// Parametry serwera zaczynają puste: wartości z kalkulatora /wymagania dotyczą tylko BPP,
// a opis zamówienia ma być neutralny.
const POLICZ = { href: "/wymagania", text: "Wartości dla BPP" }

export const OPZ_FIELD_GROUPS: { title: string; fields: OpzField[] }[] = [
  {
    title: "Zamawiający i zakres",
    fields: [
      { id: "buyer", label: "Nazwa Zamawiającego", kind: "text", hint: "nazwa Zamawiającego" },
      { id: "units", label: "Liczba instytucji obsługiwanych w systemie", kind: "text", initial: "1" },
      { id: "sso", label: "Logowanie kontem instytucji", kind: "toggle", initial: true },
      { id: "mfa", label: "Logowanie dwuskładnikowe (2FA)", kind: "toggle", initial: true },
      { id: "repository", label: "Przekazywanie prac do repozytorium instytucjonalnego", kind: "toggle", initial: false },
      { id: "repositorySystem", label: "Jakie repozytorium", kind: "text", hint: "np. DSpace", when: "repository" },
      { id: "ai", label: "Dostęp asystentów AI (np. przez protokół MCP)", kind: "toggle", initial: false },
    ],
  },
  {
    title: "Dane na start",
    fields: [
      { id: "migration", label: "Przeniesienie danych z obecnego systemu", kind: "toggle", initial: true },
      { id: "oldSystem", label: "Obecny system", kind: "text", hint: "nazwa systemu", when: "migration" },
      { id: "records", label: "Liczba rekordów", kind: "text", hint: "liczba", when: "migration" },
      { id: "pbnImport", label: "Pobranie dorobku instytucji z PBN", kind: "toggle", initial: true },
      { id: "staff", label: "Import kadr z arkusza lub POL-on", kind: "toggle", initial: true },
    ],
  },
  {
    title: "Serwer i kopie zapasowe",
    fields: [
      {
        id: "server",
        label: "Kto zapewnia serwer",
        kind: "choice",
        options: ["Zamawiający", "Wykonawca (hosting)"],
        initial: "Zamawiający",
      },
      { id: "os", label: "System operacyjny serwera", kind: "text", hint: "system operacyjny", when: "server=Zamawiający" },
      { id: "cpu", label: "Procesor (rdzenie)", kind: "text", hint: "liczba", when: "server=Zamawiający", link: POLICZ },
      { id: "ram", label: "RAM (GB)", kind: "text", hint: "liczba", when: "server=Zamawiający", link: POLICZ },
      { id: "disk", label: "Dysk (GB)", kind: "text", hint: "liczba", when: "server=Zamawiający", link: POLICZ },
      { id: "backups", label: "Kopie zapasowe", kind: "choice", options: ["codziennie", "co tydzień"], initial: "codziennie" },
    ],
  },
  {
    title: "Szkolenia, utrzymanie, gwarancja",
    fields: [
      { id: "trainingHours", label: "Szkolenia (godziny)", kind: "text", hint: "liczba" },
      {
        id: "trainingMode",
        label: "Forma szkoleń",
        kind: "choice",
        options: ["online", "w siedzibie Zamawiającego", "online i w siedzibie Zamawiającego"],
        initial: "online",
      },
      { id: "careMonths", label: "Utrzymanie (miesiące)", kind: "text", initial: "12" },
      { id: "responseCritical", label: "Reakcja na awarię (dni robocze)", kind: "text", hint: "np. 1" },
      { id: "responseOther", label: "Reakcja na inne zgłoszenia (dni robocze)", kind: "text", hint: "np. 5" },
      { id: "warrantyMonths", label: "Gwarancja (miesiące)", kind: "text", hint: "3–12" },
      {
        id: "rights",
        label: "Prawa do konfiguracji i kodu zmian",
        kind: "choice",
        options: ["przeniesieniem autorskich praw majątkowych", "licencją"],
        initial: "licencją",
      },
      { id: "launchWeeks", label: "Termin uruchomienia (tygodnie)", kind: "text", hint: "liczba" },
    ],
  },
]

export const OPZ: OpzBlock[] = [
  {
    title: "Przedmiot zamówienia",
    items: [
      { text: "Dostawa, instalacja, konfiguracja i uruchomienie systemu do ewidencji i analizy publikacji pracowników Zamawiającego ({buyer}), spełniającego wymagania z punktów 2–5. Cena obejmuje wszystkie opłaty za korzystanie z oprogramowania w okresie umowy oraz prawo do dalszego korzystania z dostarczonej wersji po jej zakończeniu." },
      { text: "Liczba instytucji obsługiwanych w jednej instalacji systemu: {units}." },
      { text: "Przeniesienie danych z obecnego systemu {oldSystem}: ok. {records} rekordów.", when: "migration" },
      { text: "Szkolenia administratorów i bibliotekarzy oraz dokumentacja w języku polskim." },
      { text: "Utrzymanie i wsparcie techniczne przez {careMonths} mies. od odbioru." },
    ],
  },
  {
    title: "Wymagania funkcjonalne",
    items: [
      { text: "Ewidencja publikacji i innych osiągnięć: artykuły, monografie i rozdziały, redakcje, materiały konferencyjne, patenty oraz rozprawy doktorskie i habilitacyjne, z pełnym opisem bibliograficznym i identyfikatorami (DOI, ISBN, ISSN)." },
      { text: "Autorzy z przypisaniem do jednostek organizacyjnych i dyscyplin naukowych, z historią zatrudnienia i identyfikatorem ORCID." },
      { text: "Struktura organizacyjna Zamawiającego (wydziały, instytuty, katedry, zakłady) z możliwością zmian w czasie." },
      { text: "Punktacja publikacji według przepisów o ewaluacji oraz wykazów czasopism i wydawnictw właściwych dla roku publikacji, aktualizowana po każdej zmianie wykazów." },
      { text: "Wyliczanie na potrzeby ewaluacji: punktów, udziałów jednostkowych (slotów), liczby N, z możliwością symulacji i doboru prac zgłaszanych do ewaluacji w każdej dyscyplinie." },
      { text: "Raporty dla autorów, jednostek, dyscyplin i władz Zamawiającego, z eksportem do formatów arkusza kalkulacyjnego i PDF." },
      { text: "Zgłaszanie publikacji przez pracowników z obiegiem weryfikacji przez bibliotekę." },
      { text: "Publiczny katalog publikacji z wyszukiwaniem i przeglądaniem według autora, jednostki, dyscypliny i roku." },
      { text: "Interfejs w języku polskim." },
    ],
  },
  {
    title: "Wymiana danych",
    items: [
      { text: "Wymiana danych z Polską Bibliografią Naukową (PBN) przez API: wysyłka publikacji i oświadczeń, pobieranie danych z PBN, raport rozbieżności między danymi lokalnymi a PBN." },
      { text: "Pobranie dotychczasowego dorobku Zamawiającego z PBN przy uruchomieniu systemu.", when: "pbnImport" },
      { text: "Import danych kadrowych z arkusza kalkulacyjnego lub z POL-on.", when: "staff" },
      { text: "Pobieranie opisów publikacji z zewnętrznych źródeł na podstawie identyfikatora (np. DOI przez Crossref)." },
      { text: "Przekazywanie opisów i plików publikacji do repozytorium instytucjonalnego Zamawiającego ({repositorySystem}).", when: "repository" },
      { text: "Dostęp do danych dla asystentów AI przez udokumentowany interfejs (np. Model Context Protocol lub równoważny), z uprawnieniami zalogowanego użytkownika.", when: "ai" },
      { text: "Eksport wszystkich danych w dowolnym momencie w otwartym, udokumentowanym formacie, bez dodatkowych opłat." },
    ],
  },
  {
    title: "Dostępność, bezpieczeństwo, dane osobowe",
    items: [
      { text: "Publiczne strony systemu zgodne z WCAG 2.1 na poziomie AA, zgodnie z ustawą z 4 kwietnia 2019 r. o dostępności cyfrowej stron internetowych i aplikacji mobilnych podmiotów publicznych. Deklarację dostępności publikuje Zamawiający, Wykonawca dostarcza informacje potrzebne do jej przygotowania." },
      { text: "Połączenia szyfrowane (HTTPS). Aktualizacje bezpieczeństwa wszystkich komponentów przez cały okres utrzymania." },
      { text: "Kopie zapasowe bazy danych wykonywane {backups}, przechowywane poza serwerem systemu, z co najmniej jednym udokumentowanym testem odtworzenia." },
      { text: "Role i uprawnienia użytkowników, dziennik zmian w rekordach." },
      { text: "Logowanie kontem instytucji (np. Microsoft Entra ID, LDAP lub OpenID Connect).", when: "sso" },
      { text: "Uwierzytelnianie dwuskładnikowe (2FA), co najmniej dla kont z dostępem do części administracyjnej, zapewnione w systemie albo przez system logowania Zamawiającego, z możliwością wymuszenia go przez administratora i bezpiecznego odzyskania dostępu po utracie drugiego składnika.", when: "mfa" },
      { text: "Przetwarzanie danych osobowych zgodnie z RODO. Umowa powierzenia przetwarzania (art. 28 RODO), jeśli Wykonawca przetwarza dane osobowe w imieniu Zamawiającego." },
    ],
  },
  {
    title: "Środowisko",
    items: [
      { text: "Zamawiający udostępnia serwer: {os}, rdzenie procesora: {cpu}, RAM: {ram} GB, dysk: {disk} GB, ze zdalnym dostępem administracyjnym dla Wykonawcy.", when: "server=Zamawiający" },
      { text: "Wykonawca zapewnia hosting na serwerach zlokalizowanych w Unii Europejskiej.", when: "server=Wykonawca (hosting)" },
    ],
  },
  {
    title: "Szkolenia i dokumentacja",
    items: [
      { text: "Szkolenie administratorów i bibliotekarzy: {trainingHours} godz., {trainingMode}." },
      { text: "Dokumentacja administratora i instrukcja dla użytkowników w języku polskim." },
    ],
  },
  {
    title: "Utrzymanie",
    items: [
      { text: "Maksymalny czas reakcji w dniach roboczych: na awarię uniemożliwiającą korzystanie z systemu {responseCritical}, na pozostałe zgłoszenia {responseOther}." },
      { text: "Dostosowanie systemu do zmian przepisów o ewaluacji, wykazów czasopism i wydawnictw oraz zmian API PBN w okresie utrzymania, w ramach wynagrodzenia." },
      { text: "Aktualizacje bezpieczeństwa i kopie zapasowe zgodnie z punktem 4." },
    ],
  },
  {
    title: "Odbiór, gwarancja, prawa",
    items: [
      { text: "Odbiór po testach akceptacyjnych przeprowadzonych przez Zamawiającego, protokołem odbioru." },
      { text: "Gwarancja: {warrantyMonths} mies. od odbioru." },
      { text: "Przekazanie Zamawiającemu konfiguracji oraz kodu źródłowego modyfikacji wykonanych na jego potrzeby, wraz z {rights} na polach eksploatacji określonych w umowie, tak aby Zamawiający mógł je dalej używać i zmieniać, także przy pomocy innych wykonawców. [Treść tego zapisu uzgodnijcie z prawnikiem.]" },
      { text: "Po zakończeniu umowy Wykonawca przekazuje komplet danych w formacie z punktu 3 i współpracuje przy ich przeniesieniu." },
    ],
  },
  {
    title: "Termin",
    items: [
      { text: "Uruchomienie systemu w ciągu {launchWeeks} tyg. od udostępnienia serwera i przekazania danych kadrowych." },
    ],
  },
]

export const PITFALLS: { title: string; text: string }[] = [
  {
    title: "Nazwa produktu w opisie",
    text: "Opis przedmiotu zamówienia powinien być neutralny. Nazwę produktu można wskazać tylko wyjątkowo, gdy nie da się opisać zamówienia wystarczająco precyzyjnie, z dopiskiem „lub równoważny” (art. 99 ust. 5 Pzp) i z kryteriami równoważności (art. 99 ust. 6 Pzp). Wzór powyżej opisuje wymagania funkcjami, ale napisał go dostawca BPP: zostawcie tylko to, czego naprawdę potrzebujecie, i sprawdźcie, czy wymagania spełni więcej niż jeden system.",
  },
  {
    title: "Doświadczenie w kryteriach oceny",
    text: "Doświadczenia samego wykonawcy nie ocenia się w kryteriach oceny ofert (art. 241 ust. 3 Pzp). Można go wymagać w warunkach udziału, w liczbie proporcjonalnej do zamówienia (art. 112 Pzp). W kryteriach można ocenić doświadczenie osób skierowanych do realizacji, jeśli może mieć znaczący wpływ na jakość wykonania (art. 242 ust. 2 pkt 5 Pzp).",
  },
  {
    title: "Wygórowane warunki udziału",
    text: "Warunki mają być proporcjonalne do przedmiotu zamówienia (art. 112 ust. 1 Pzp). Wymóg wielu wdrożeń o dużej wartości przy systemie za kilkadziesiąt tysięcy zawęża konkurencję i podnosi ceny.",
  },
  {
    title: "Sama cena",
    text: "Przy systemie, z którego korzysta się latami, liczą się też czas reakcji, gwarancja i nadążanie za zmianami przepisów o ewaluacji. Można je wpisać jako kryteria oceny albo jako wymagania w opisie. Część zamawiających publicznych może nadać cenie wagę powyżej 60% tylko wtedy, gdy określi w opisie wymagania jakościowe dotyczące co najmniej głównych elementów zamówienia (art. 246 Pzp).",
  },
  {
    title: "Dane zamknięte u wykonawcy",
    text: "Bez obowiązku eksportu wszystkich danych w otwartym formacie i przekazania konfiguracji zmiana wykonawcy oznacza ponowne wprowadzanie dorobku. Wpiszcie eksport danych i współpracę przy przeniesieniu na koniec umowy.",
  },
  {
    title: "Opłaty licencyjne po latach",
    text: "Licencja czasowa albo opłata za liczbę użytkowników lub rekordów rośnie razem z dorobkiem. Sprawdźcie, czy oferta obejmuje prawo do korzystania z systemu także po zakończeniu umowy utrzymania.",
  },
  {
    title: "Przeniesienie danych „w ciemno”",
    text: "Bez próbki danych wykonawcy wyceniają przeniesienie z dużym zapasem albo pomijają trudne przypadki. Wystarczy reprezentatywna próbka eksportu z obecnego systemu, w miarę możliwości bez danych osobowych, udostępniona wszystkim wykonawcom.",
  },
  {
    title: "Zamówienie poniżej progu",
    text: "Wiele wdrożeń systemu do ewidencji publikacji ma wartość poniżej progu stosowania Pzp. Wtedy obowiązuje regulamin zamówień Waszej instytucji, a przy środkach z funduszy UE powyżej 80 tys. zł netto co do zasady także zasada konkurencyjności (sprawdźcie warunki dofinansowania). Neutralny opis i proporcjonalne warunki warto stosować zawsze.",
  },
]

export type Fragment = { title: string; text: string }

export const FRAGMENTS: Fragment[] = [
  {
    title: "Opis rozwiązania",
    text: "Dorobek naukowy [nazwa instytucji] będzie ewidencjonowany w systemie do zarządzania bibliografią publikacji pracowników, wybranym w postępowaniu konkurencyjnym, z prawem do bezterminowego korzystania i eksportem danych w otwartym formacie. System będzie prowadzić pełny opis publikacji z przypisaniem autorów do jednostek i dyscyplin, wymieniać dane z Polską Bibliografią Naukową przez API i wyliczać wskaźniki potrzebne w ewaluacji jakości działalności naukowej.",
  },
  {
    title: "Wskaźniki",
    text: "Proponowane wskaźniki produktu i rezultatu: liczba publikacji zewidencjonowanych i przekazanych do PBN [liczba] w ciągu [okres]; odsetek pracowników z przypisaną dyscypliną i identyfikatorem ORCID [%]; liczba przeszkolonych bibliotekarzy i administratorów [liczba]; skrócenie czasu przygotowania danych do ewaluacji [z ... do ...].",
  },
  {
    title: "Trwałość projektu",
    text: "Po zakończeniu projektu system będzie utrzymywany przez [nazwa instytucji] ze środków własnych, w ramach umowy serwisowej obejmującej aktualizacje, kopie zapasowe i dostosowanie do zmian przepisów o ewaluacji. Szacowany koszt: [kwota] zł netto rocznie, do tego koszt serwera lub hostingu. Umowa zapewni prawo do dalszego korzystania z oprogramowania i eksport danych w otwartym formacie, więc utrzymanie będzie można powierzyć także innemu wykonawcy.",
  },
  {
    title: "Bezpieczeństwo logowania",
    text: "Dostęp do części administracyjnej systemu będzie chroniony uwierzytelnianiem dwuskładnikowym (2FA), zapewnionym w systemie albo przez system logowania instytucji. Oprócz hasła użytkownik potwierdzi tożsamość drugim składnikiem, np. jednorazowym kodem z aplikacji w telefonie albo kluczem bezpieczeństwa. Administrator będzie mógł wymagać drugiego składnika od wskazanych kont.",
  },
  {
    title: "Otwarte API",
    text: "Dane o dorobku naukowym [nazwa instytucji] będą dostępne przez otwarte, udokumentowane API, tylko do odczytu i bez dodatkowych opłat. Publikacje, autorzy, jednostki i źródła będzie można pobierać w powszechnie używanym formacie (np. JSON), także tylko rekordy zmienione od podanej daty. Dzięki temu strona internetowa instytucji, repozytorium, system sprawozdawczy albo hurtownia danych skorzystają z tych samych danych bez ręcznego przepisywania. Dane publiczne będą dostępne bez logowania, a [nazwa instytucji] zdecyduje, które z nich udostępnia.",
  },
  {
    title: "Otwarty kod źródłowy",
    text: "Projekt zakłada system, którego kod źródłowy jest publicznie dostępny na otwartej licencji (np. MIT, GPL lub równoważnej). [nazwa instytucji] będzie mogła używać go bezterminowo, sprawdzać jego działanie i bezpieczeństwo, zmieniać go i zlecać rozwój dowolnie wybranym wykonawcom. Ogranicza to zależność od jednego dostawcy i ułatwia utrzymanie rezultatów po zakończeniu projektu, a z ulepszeń sfinansowanych ze środków publicznych będą mogły korzystać także inne instytucje. [Dopiszcie, dlaczego otwarty kod jest potrzebny w Waszym projekcie. Jeśli ma być wymogiem w zamówieniu, uzasadnijcie to w dokumentacji.]",
  },
  {
    title: "Sztuczna inteligencja w dostępie do danych",
    text: "System umożliwi korzystanie z danych o dorobku naukowym z pomocą sztucznej inteligencji, np. na poniższe sposoby [zostawcie tylko te, które planujecie]. Zapytania przez AI: użytkownik zada pytanie zwykłym zdaniem, a system zamieni je na zapytanie do bazy i pokaże listę prac, ranking autorów albo zestawienie. Czat AI: użytkownik w rozmowie doprecyzuje pytanie i zawęzi wyniki kolejnymi wiadomościami. Integracja przez otwarty protokół MCP (Model Context Protocol) lub równoważny: zewnętrzny asystent AI połączy się z systemem z uprawnieniami zalogowanego użytkownika, domyślnie tylko do odczytu. Wyniki zapytań i czatu będą pochodzić z bazy systemu, a użytkownik zobaczy zapytanie, na podstawie którego powstały. [nazwa instytucji] wybierze model językowy, także działający na własnym serwerze, ustali limit kosztów i będzie mogła wyłączyć te funkcje.",
  },
  {
    title: "Ryzyka i ich ograniczenie",
    text: "Utrata danych: codzienne kopie zapasowe poza serwerem i okresowy test odtworzenia. Zmiany przepisów o ewaluacji i API PBN: aktualizacje w ramach umowy serwisowej. Uzależnienie od dostawcy: prawo do dalszego korzystania z oprogramowania, eksport danych w otwartym formacie. Opóźnienie uruchomienia: próbka danych analizowana przed rozpoczęciem prac, raport z liczbą rekordów przed i po przeniesieniu.",
  },
]
