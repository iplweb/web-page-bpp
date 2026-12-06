// Wymagania serwera BPP. Źródło: dokumentacja bpp-deploy (konfiguracja/limity-zasobow.md):
// minimum 12 GB RAM, zalecane 16 GB+; opcjonalne usługi mają stały limit pamięci,
// który dolicza się do wymagań. Zmieniasz tu — zmienia się wszędzie.

export const BAZA = {
  ramMin: 12,
  ramZalecane: 16,
  dyskMin: 30,
  dyskZalecany: 64,
}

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
    nazwa: "Odczyt danych publikacji z pliku PDF",
    opis: "Usługa GROBID na tym samym serwerze",
    ram: 4,
    dysk: 1,
    href: "/odczyt-pdf",
  },
]
