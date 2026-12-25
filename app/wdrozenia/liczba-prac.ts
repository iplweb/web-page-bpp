import { unstable_cache } from "next/cache"

const RODZAJE = ["wydawnictwo_ciagle", "wydawnictwo_zwarte"]

export type Wynik = { prace: number; pobrano: number }

/** Ile tygodni wstecz szukamy ostatniego udanego wyniku. */
const PAMIEC = 12

/** Data ostatniego poniedziałku po 6:00 czasu polskiego (albo `wstecz` tygodni wcześniej). Nowa data = pytamy na nowo. */
function tydzien(wstecz = 0): string {
  const d = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Warsaw" }))
  d.setHours(d.getHours() - 6)
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7) - 7 * wstecz)
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-")
}

async function zapytaj(adres: string, rodzaj: string): Promise<number> {
  const url = new URL(`/api/v1/${rodzaj}/?format=json&limit=1`, adres)
  const odpowiedz = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(10_000) })
  if (!odpowiedz.ok) throw new Error(`HTTP ${odpowiedz.status}`)
  const { count } = await odpowiedz.json()
  if (!Number.isInteger(count)) throw new Error("brak pola count")
  return count
}

// Zapamiętujemy tylko udane odpowiedzi: po błędzie następne odświeżenie strony pyta ponownie.
const pobierz = unstable_cache(
  async (adres: string, zTygodnia: string): Promise<Wynik> => {
    if (zTygodnia !== tydzien()) throw new Error(`brak wyniku z tygodnia ${zTygodnia}`)
    const liczby = await Promise.all(RODZAJE.map((r) => zapytaj(adres, r)))
    return { prace: liczby.reduce((a, b) => a + b, 0), pobrano: Date.now() }
  },
  ["liczba-prac"],
)

/** Liczba prac z publicznego API instalacji BPP. Gdy API nie odpowiada: ostatni udany wynik, a w ostateczności `zapas`. */
export async function liczbaPrac(adres: string, zapas: Wynik): Promise<Wynik> {
  try {
    return await pobierz(adres, tydzien())
  } catch (blad) {
    console.error(`Nie udało się pobrać liczby prac z ${adres}, zostaje poprzednia`, blad)
  }
  for (let wstecz = 1; wstecz <= PAMIEC; wstecz++) {
    try {
      return await pobierz(adres, tydzien(wstecz))
    } catch {
      // W tamtym tygodniu też nie było odpowiedzi: szukamy wcześniej.
    }
  }
  return zapas
}
