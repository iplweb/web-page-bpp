import Link from "next/link"

// Typical BPP implementation. Durations are proposed typical ranges, to be
// confirmed by the author; keep them in step with app/przetargi and the
// pricing page.

type Step = { title: string; time: string; we: string; you: string; optional?: boolean }

const STEPS: Step[] = [
  {
    title: "Rozmowa i kwestionariusz",
    time: "tydzień 1",
    we: "Poznajemy potrzeby i oglądamy obecny system oraz próbkę danych.",
    you: "Wypełniony kwestionariusz, a przy przenoszeniu danych próbka eksportu z obecnego systemu.",
  },
  {
    title: "Zamówienie i umowa",
    time: "1–2 tygodnie",
    we: "Na prośbę wycena do szacowania wartości zamówienia, a po wyborze wykonawcy umowa z zakresem, etapami i terminami.",
    you: "Procedura zamówienia zgodna z Waszymi zasadami i decyzja.",
  },
  {
    title: "Serwer i dostępy",
    time: "równolegle",
    we: "Podajemy wymagania i sprawdzamy gotowy serwer.",
    you: "Serwer z systemem Ubuntu (co najmniej 12 GB RAM, więcej przy funkcjach dodatkowych), domena, dostęp SSH, konto pocztowe SMTP.",
  },
  {
    title: "Instalacja i konfiguracja",
    time: "1–2 tygodnie",
    we: "BPP na Waszym serwerze, struktura jednostek, dyscypliny, wygląd w barwach uczelni, kopie zapasowe, logowanie kontem instytucji.",
    you: "Struktura organizacyjna, lista pracowników z dyscyplinami, logo i kolory, osoba kontaktowa w bibliotece.",
  },
  {
    title: "Przeniesienie danych",
    time: "2–6 tygodni",
    we: "Konwersja publikacji, autorów i jednostek z dotychczasowego systemu, raport z liczbą rekordów przed i po.",
    you: "Eksport danych ze starego systemu, decyzje w sprawach niejednoznacznych rekordów.",
    optional: true,
  },
  {
    title: "PBN",
    time: "1–2 tygodnie",
    we: "Połączenie z API PBN, pobranie danych instytucji z PBN, porównanie rozbieżności z danymi w BPP.",
    you: "Dostęp do API PBN dla instytucji i osoba, która zna Wasze konto w PBN.",
  },
  {
    title: "Testy i szkolenia",
    time: "1–2 tygodnie",
    we: "Szkolenie bibliotekarzy i administratorów (w zakresie umowy), dokumentacja, poprawki po testach.",
    you: "Testy na własnych przykładach i lista uwag.",
  },
  {
    title: "Uruchomienie i odbiór",
    time: "1 dzień",
    we: "Przełączenie na docelowy adres.",
    you: "Zmiana DNS, protokół odbioru.",
  },
  {
    title: "Opieka",
    time: "według umowy",
    we: "Aktualizacje, także po zmianach przepisów i wykazów, kopie zapasowe; pomoc przy ewaluacji i PBN w wariantach, które ją obejmują.",
    you: "Zgłaszanie uwag i potrzeb.",
  },
]

export function TimelineSection({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const Heading = heading
  return (
    <section id="harmonogram" className="scroll-mt-24">
      <Heading className={heading === "h1" ? "text-4xl font-bold text-foreground text-balance" : "text-2xl font-semibold text-foreground sm:text-3xl"}>
        Jak przebiega wdrożenie
      </Heading>
      <p className="mt-4 max-w-[75ch] leading-relaxed text-muted-foreground">
        Typowy harmonogram nowej instalacji BPP. Część kroków idzie równolegle, a terminy liczymy od chwili, gdy mamy to,
        czego potrzebujemy od Was.
      </p>
      <ol className="mt-8 border-t">
        {STEPS.map((step) => (
          <li
            key={step.title}
            className="grid gap-3 border-b py-6 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)_minmax(0,1fr)] md:gap-6"
          >
            <div>
              <h3 className="font-semibold text-foreground">{step.title}</h3>
              <p className="mt-1 text-sm font-medium text-amber-700">{step.time}</p>
              {step.optional && <p className="mt-1 text-xs text-muted-foreground">tylko przy zmianie systemu</p>}
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              <span className="mr-2 font-semibold text-foreground">My:</span>
              {step.we}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              <span className="mr-2 font-semibold text-foreground">Wy:</span>
              {step.you}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-8 max-w-[75ch] leading-relaxed text-foreground">
        Sama instalacja trwa 1–2 tygodnie od udostępnienia serwera. Od pierwszej rozmowy do uruchomienia mijają zwykle 1–3
        miesiące, bo dochodzą zamówienie, przeniesienie danych, PBN, testy i szkolenia.
      </p>
      <Link
        href="/kwestionariusz"
        className="mt-6 inline-flex items-center rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        Wypełnij kwestionariusz wdrożeniowy
      </Link>
    </section>
  )
}
