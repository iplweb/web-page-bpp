import Link from "next/link"

interface Nowosc {
  title: string
  description: string
  href: string
  cta: string
}

// Najnowsze na górze. Nowości prowadzą do odpowiedniej kategorii na stronie
// „Możliwości” (/mozliwosci#…), skąd jest link do podstrony, jeśli ją ma.
const nowosci: Nowosc[] = [
  {
    title: "Rozmowa z bazą (AI)",
    description: "Czat, który dopyta, o którego Kowalskiego chodzi, i zawęzi wynik kolejną wiadomością.",
    href: "/rozmowa-z-baza",
    cta: "Zobacz rozmowę",
  },
  {
    title: "Wyszukiwanie własnymi słowami (AI)",
    description: "Napisz pytanie po polsku, a BPP zamieni je na zapytanie i pokaże listę prac, ranking albo tabelę.",
    href: "/wyszukiwanie-ai",
    cta: "Zobacz przykłady",
  },
  {
    title: "Dane publikacji z pliku PDF",
    description:
      "Upuść PDF w importerze albo w zgłoszeniu — tytuł, autorzy, DOI i czasopismo uzupełnią się same.",
    href: "/odczyt-pdf",
    cta: "Zobacz, jak działa",
  },
  {
    title: "Kreator wyglądu",
    description: "Kolory, czcionki, logo i tryb ciemny uczelni, z podglądem na żywo.",
    href: "/mozliwosci#interfejs",
    cta: "Zobacz kreator",
  },
  {
    title: "Metryki ewaluacyjne",
    description: "Punkty i sloty każdego autora w każdej dyscyplinie, optymalizacja wyboru prac, zestawienia dla jednostek.",
    href: "/mozliwosci#raporty",
    cta: "Zobacz metryki",
  },
  {
    title: "BPP w Twoim asystencie AI",
    description: "Wbudowany serwer MCP podłącza bibliografię do Claude, ChatGPT i innych asystentów.",
    href: "/bpp-ai",
    cta: "Zobacz, jak podłączyć",
  },
  {
    title: "Interoperacyjność z euroCRIS",
    description: "Eksport w standardzie CERIF-XML wg wytycznych OpenAIRE, projekty i granty.",
    href: "/mozliwosci#integracje",
    cta: "Zobacz szczegóły",
  },
  {
    title: "Gotowy instalator BPP dla Windows",
    description: "Mały plik BPP-Setup uruchamiany dwuklikiem sam pobierze i skonfiguruje wszystkie komponenty.",
    href: "/zrodla?os=windows",
    cta: "Zobacz instrukcję",
  },
]

export function Nowosci() {
  return (
    <section id="nowosci" className="sekcja bg-secondary" aria-labelledby="nowosci-tytul">
      <div className="container uklad">
        <div>
          <h2 id="nowosci-tytul">Nowości</h2>
          <p className="mt-6">
            <Link href="/mozliwosci" className="odsylacz">
              Wszystkie możliwości systemu
            </Link>
          </p>
        </div>
        <ul className="spis">
          {nowosci.map((item) => (
            <li key={item.href}>
              <h3>{item.title}</h3>
              <div>
                <p>{item.description}</p>
                <p className="mt-2">
                  <Link href={item.href} className="odsylacz">
                    {item.cta}
                  </Link>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
