// Wymagania serwera BPP. Źródła: dokumentacja bpp-deploy (konfiguracja/limity-zasobow.md:
// minimum 12 GB RAM, zalecane 16 GB+; GROBID: +5 GB RAM, +4 GB dysku) oraz zajętość dysku
// na działających instalacjach (grudzień 2026: 25–50 GB łącznie z kopiami zapasowymi).
// Zmieniasz tu — zmienia się wszędzie.

export const RAM = { min: 12, zalecane: 16 }

/** Procesor: rdzenie (vCPU) i wydajność w teście PassMark CPU Mark (cpubenchmark.net) — jak w opisach zamówień. */
export const CPU = { min: 4, zalecane: 8, passmarkMin: 8000, passmarkZalecane: 15000 }
export const fmtPkt = (n: number) => n.toLocaleString("pl-PL")

/** System, obrazy Dockera, logi, monitoring i archiwum obrazów do odtworzenia serwera. */
export const DYSK_BAZOWY = 20

/** Ile kopii bazy i plików trzyma nocny backup na serwerze (DJANGO_BPP_BACKUP_KEEP_LAST). */
export const KOPIE_LOKALNE = 7

/** Kopia bazy jest skompresowana — liczymy ok. 1/3 rozmiaru bazy. */
export const KOMPRESJA_KOPII_BAZY = 1 / 3

export const ROZMIARY_BAZY = [
  { id: "mala", nazwa: "Mała", opis: "instytut, kilkanaście tysięcy prac", gb: 1 },
  { id: "srednia", nazwa: "Średnia", opis: "uczelnia, kilkadziesiąt tysięcy prac", gb: 3 },
  { id: "duza", nazwa: "Duża", opis: "duża uczelnia, wiele lat danych", gb: 8 },
]

export interface Opcja {
  id: string
  nazwa: string
  opis: string
  ram: number
  dysk: number
  href?: string
}

export const OPCJE: Opcja[] = [
  {
    id: "grobid",
    nazwa: "Import publikacji z pliku PDF",
    opis: "usługa GROBID na tym samym serwerze; przesłane pliki PDF zostają na dysku",
    ram: 5,
    dysk: 4,
    href: "/odczyt-pdf",
  },
]

export const zaokraglij = (gb: number, krok: number) => Math.ceil(gb / krok) * krok

/** Stan początkowy kalkulatora na /wymagania: średnia baza, 2 GB plików zgłoszeń, bez dodatków. */
export const BAZA_DOMYSLNA = "srednia"
export const PLIKI_DOMYSLNIE = 2

/** Dysk (GB): minimum, zalecany z zapasem na kolejne lata i to, co faktycznie zajęte. */
export function wymaganiaDysku(bazaGb: number, plikiGb: number, dyskDodatki = 0) {
  const dyskBaza = bazaGb * (1 + KOPIE_LOKALNE * KOMPRESJA_KOPII_BAZY)
  const dyskPliki = plikiGb * (1 + KOPIE_LOKALNE)
  const zajete = DYSK_BAZOWY + dyskBaza + dyskPliki + dyskDodatki
  // Wolne miejsce: archiwum obrazów do odtworzenia serwera wymaga zajętości ≤ 80% (min. 10 GB wolnego),
  // a próba aktualizacji na kopii bazy — ok. 2,5 × rozmiar bazy.
  const zapas = Math.max(10, zajete * 0.25) + 2.5 * bazaGb
  const min = zaokraglij(zajete + zapas, 10)
  return { min, zalecany: zaokraglij(min * 1.5, 10), zajete }
}

/** Zalecany dysk w stanie początkowym kalkulatora (np. domyślna wartość w opisie zamówienia). */
export function dyskZalecany() {
  const baza = ROZMIARY_BAZY.find((b) => b.id === BAZA_DOMYSLNA) ?? ROZMIARY_BAZY[1]
  return wymaganiaDysku(baza.gb, PLIKI_DOMYSLNIE).zalecany
}
