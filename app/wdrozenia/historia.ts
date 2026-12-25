/**
 * Ile prac wydanych do końca danego roku jest razem w publicznych instalacjach BPP.
 * Pobrane raz, 25.12.2026, z API (parametr rok_max), żeby co tydzień nie wysyłać do nich setek zapytań.
 * Ostatni punkt wykresu, czyli bieżący rok, strona dokłada sama z aktualnej sumy.
 */
export const HISTORIA = [
  { rok: 2004, prace: 53472 },
  { rok: 2005, prace: 59052 },
  { rok: 2006, prace: 65202 },
  { rok: 2007, prace: 71513 },
  { rok: 2008, prace: 77197 },
  { rok: 2009, prace: 82973 },
  { rok: 2010, prace: 88342 },
  { rok: 2011, prace: 93883 },
  { rok: 2012, prace: 99388 },
  { rok: 2013, prace: 105394 },
  { rok: 2014, prace: 111829 },
  { rok: 2015, prace: 118797 },
  { rok: 2016, prace: 126195 },
  { rok: 2017, prace: 134608 },
  { rok: 2018, prace: 142744 },
  { rok: 2019, prace: 150135 },
  { rok: 2020, prace: 156175 },
  { rok: 2021, prace: 162452 },
  { rok: 2022, prace: 168948 },
  { rok: 2023, prace: 175348 },
  { rok: 2024, prace: 181984 },
  { rok: 2025, prace: 187990 },
]

/** Ile instalacji BPP działało od danego roku i kto wtedy doszedł. Federacja trzech uczelni to jedna instalacja. */
export const INSTALACJE = [
  { rok: 2004, ile: 1, doszly: "UM Lublin" }, // od 2003
  { rok: 2006, ile: 2, doszly: "UP Lublin" }, // wtedy Akademia Rolnicza (pierwsza wersja, w PHP)
  { rok: 2023, ile: 3, doszly: "Akademia Pożarnicza" },
  { rok: 2025, ile: 6, doszly: "PIWet, IPIŚ PAN, IHiT" },
  { rok: 2026, ile: 7, doszly: "UAFM, VIZJA, UZW" },
]

/** Licencja MIT jest w kodzie BPP od 12 lipca 2015 roku. */
export const OPEN_SOURCE = 2015

/** Okresy ewaluacji jakości działalności naukowej (pierwszy i ostatni rok). */
export const EWALUACJE = [
  { od: 2017, do: 2021 },
  { od: 2022, do: 2025 },
]

/** Od kiedy BPP ma wsparcie sztucznej inteligencji (strona /bpp-ai). */
export const WSPARCIE_AI = 2026
