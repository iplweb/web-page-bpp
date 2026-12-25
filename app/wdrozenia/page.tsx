import { SITE_URL, withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Info, ExternalLink } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ROK_STARTU } from "@/lib/staz"
import { cn } from "@/lib/utils"
import { JsonLd } from "@/components/json-ld"
import { LiczbaZData } from "@/components/liczba-z-data"
import { WykresPrac } from "@/components/wykres-prac"
import { KLIENCI, ZAPAS_Z_DNIA } from "./klienci"
import { EWALUACJE, HISTORIA, INSTALACJE, OPEN_SOURCE, WSPARCIE_AI } from "./historia"
import { liczbaPrac, type Wynik } from "./liczba-prac"

export const metadata: Metadata = withSeo("/wdrozenia", {
  title: "Wdrożenia - Bibliografia Publikacji Pracowników",
  description: "Przykłady wdrożeń systemu BPP w polskich uczelniach i instytutach badawczych — uniwersytety, akademie i instytuty naukowe.",
})

type Klient = (typeof KLIENCI)[number]

const FEDERACJA = KLIENCI.filter((k) => k.federacja)
const SAMODZIELNE = KLIENCI.filter((k) => k.adres && !k.federacja)
const UCZELNIE = SAMODZIELNE.slice(0, 3)
const OTWARTE = SAMODZIELNE.slice(3)
const WEWNETRZNE = KLIENCI.filter((k) => !k.adres)

// Co godzinę strona sprawdza tylko, czy zaczął się nowy tydzień. Instalacje pyta raz w tygodniu (liczba-prac.ts).
export const revalidate = 3600

function Naglowek({ klient }: { klient: Klient }) {
  return (
    <div className="flex items-start gap-5">
      <div className="grid h-20 w-20 shrink-0 place-items-center border border-border bg-white p-2">
        {klient.logo ? (
          <Image src={klient.logo} alt="" width={62} height={62} className="h-[62px] w-[62px] object-contain" />
        ) : (
          <span aria-hidden="true" className="text-xl font-bold">
            {klient.skrot}
          </span>
        )}
      </div>
      <div>
        <h3>{klient.nazwa}</h3>
        <p>{klient.rodzaj}</p>
      </div>
    </div>
  )
}

function Odwiedz({ klient }: { klient: Klient }) {
  return (
    <Button asChild>
      <a href={klient.adres} target="_blank" rel="noopener noreferrer">
        {klient.link}
        <span className="sr-only"> (otwiera się w nowej karcie)</span>
        <ExternalLink className="ml-2 h-4 w-4" />
      </a>
    </Button>
  )
}

const dzien = new Intl.DateTimeFormat("pl-PL", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Warsaw" })
const godzina = new Intl.DateTimeFormat("pl-PL", { timeStyle: "short", timeZone: "Europe/Warsaw" })
const liczba = new Intl.NumberFormat("pl-PL", { useGrouping: true })

function odmiana(n: number) {
  if (n === 1) return "praca"
  const jednosci = n % 10
  const nascie = n % 100 >= 12 && n % 100 <= 14
  return jednosci >= 2 && jednosci <= 4 && !nascie ? "prace" : "prac"
}

/** Cztery wiersze wspólne dla całego rzędu (subgrid): nazwa, opis, liczba prac, przycisk. */
function Pozycja({ klient, wynik, className }: { klient: Klient; wynik?: Wynik | null; className?: string }) {
  return (
    <li className={cn("row-span-4 grid grid-cols-[minmax(0,1fr)] grid-rows-subgrid justify-items-start", className)}>
      <Naglowek klient={klient} />
      <p className="mt-5">{klient.opis}</p>
      <div className="mt-5 empty:hidden">
        {wynik && (
          <LiczbaZData dymek={`Pobrano ${dzien.format(wynik.pobrano)} o ${godzina.format(wynik.pobrano)}`}>
            {liczba.format(wynik.prace)} {odmiana(wynik.prace)}
          </LiczbaZData>
        )}
      </div>
      <div className="mt-5 empty:hidden">{klient.adres && <Odwiedz klient={klient} />}</div>
    </li>
  )
}

export default async function WdrozeniaPage() {
  const wyniki = new Map(
    await Promise.all(
      KLIENCI.map(async (k) => {
        const zapas = { prace: k.prace ?? 0, pobrano: ZAPAS_Z_DNIA }
        return [k.skrot, k.adres ? await liczbaPrac(k.adres, zapas) : null] as const
      }),
    ),
  )
  // Bez instalacji w sieciach wewnętrznych, dlatego na stronie jest „ponad”.
  const suma = [...wyniki.values()].reduce((razem, w) => razem + (w?.prace ?? 0), 0)
  const punkty = [...HISTORIA, { rok: new Date().getFullYear(), prace: suma }]

  const daneStrukturalne = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/wdrozenia#lista`,
    name: "Wdrożenia systemu Bibliografia Publikacji Pracowników (BPP)",
    numberOfItems: KLIENCI.length,
    itemListElement: KLIENCI.map((k, i) => {
      const wynik = wyniki.get(k.skrot)
      return {
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "DataCatalog",
          name: `Bibliografia publikacji: ${k.nazwa}`,
          ...(k.adres && { url: k.adres }),
          ...(wynik && {
            description: `${liczba.format(wynik.prace)} ${odmiana(wynik.prace)} w bazie BPP`,
            dateModified: new Date(wynik.pobrano).toISOString(),
          }),
          provider: { "@type": "Organization", name: k.nazwa, description: k.opis },
          isBasedOn: { "@id": `${SITE_URL}/#software` },
        },
      }
    }),
  }

  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd data={daneStrukturalne} />
      <Navigation />

      <main className="flex-1">
        <div className="container pb-24">
          {/* Header */}
          <div className="pas relative">
            <WykresPrac punkty={punkty} instalacje={INSTALACJE} openSource={OPEN_SOURCE} wsparcieAi={WSPARCIE_AI} ewaluacje={EWALUACJE}>
              <h1>Przykłady wdrożeń</h1>
              <p>
                System Bibliografia Publikacji Pracowników jest z powodzeniem wykorzystywany w polskich instytucjach
                naukowych do zarządzania dorobkiem naukowym.
              </p>
            </WykresPrac>
          </div>

          <h2 className="sr-only">Uczelnie i instytuty</h2>
          <ul className="grid gap-x-10 lg:grid-cols-3">
            {UCZELNIE.map((k) => (
              <Pozycja key={k.nazwa} klient={k} wynik={wyniki.get(k.skrot)} className="border-t border-border py-9" />
            ))}
          </ul>

          <section className="mb-9 border-[3px] border-[var(--pomarancz)] px-5 pb-6 pt-5 xl:-mx-6 xl:px-[21px]">
            <p>
              <strong>Instalacja federacyjna:</strong> trzy uczelnie, jeden system BPP.{" "}
              <Link href="/mozliwosci#federacje" className="odsylacz">
                Jak działa federacja
              </Link>
            </p>
            <ul className="mt-6 grid gap-x-10 max-lg:[&>li+li]:mt-9 lg:grid-cols-3">
              {FEDERACJA.map((k) => (
                <Pozycja key={k.nazwa} klient={k} wynik={wyniki.get(k.skrot)} />
              ))}
            </ul>
          </section>

          <div className="mb-20 grid gap-x-10 gap-y-9 lg:grid-cols-3 lg:grid-rows-[auto_repeat(4,auto)] lg:gap-y-0">
            <section className="border-t border-border pt-5 lg:row-span-5 lg:grid lg:grid-rows-subgrid">
              <p>
                <strong>Otwarta bibliografia:</strong> dostępna dla każdego.
              </p>
              <ul className="mt-6 grid lg:row-span-4 lg:grid-rows-subgrid">
                {OTWARTE.map((k) => (
                  <Pozycja key={k.nazwa} klient={k} wynik={wyniki.get(k.skrot)} />
                ))}
              </ul>
            </section>
            <section className="border-t border-border pt-5 lg:col-span-2 lg:row-span-5 lg:grid lg:grid-rows-subgrid">
              <p>
                <strong>Ciche wdrożenia:</strong> BPP działa w sieci wewnętrznej instytucji.
              </p>
              <ul className="mt-6 grid gap-x-10 max-lg:[&>li+li]:mt-9 lg:row-span-4 lg:grid-cols-2 lg:grid-rows-subgrid">
                {WEWNETRZNE.map((k) => (
                  <Pozycja key={k.nazwa} klient={k} />
                ))}
              </ul>
            </section>
          </div>

          <section className="uklad mb-20 border-t border-border pt-14">
            <h2>Od kilkuset prac do ponad stu tysięcy</h2>
            <div className="text-lg">
              <p>
                Uczelnia medyczna z ponad stu tysiącami prac i szkoła, która ma ich kilkaset. Weterynaria,
                pożarnictwo, logistyka, hematologia, inżynieria środowiska. Jedna uczelnia na własnym serwerze albo trzy na
                wspólnym.
              </p>
              <p className="mt-4 font-bold">
                Wszędzie działa ten sam BPP: jedna wersja, te same funkcje, ta sama licencja.
              </p>
              <p className="mt-4">
                Uczelnie i instytuty korzystające z BPP robią bardzo ważne rzeczy. Czy równie ważna jest
                sprawozdawczość, do której co chwila ktoś coś dokłada? Warto się nad tym zastanowić. Jesteśmy dumni, że
                możemy zdjąć z nich część tego ciężaru, żeby miały czas na to, co naprawdę stanowi o sensie ich pracy.
              </p>
              <p className="mt-4">
                Jaki jest sekret naszego sukcesu? Trudno to opisać słowami. Najlepiej przekonać się samemu.
              </p>
              <Button asChild className="mt-6">
                <Link href="/demo">Zamów serwis demo</Link>
              </Button>
            </div>
          </section>

          {/* Informacja o wdrożeniach */}
          <div className="mb-12">
            <Card className="border-t-0 bg-secondary px-6">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Info className="h-6 w-6 text-amber-600" />
                  <CardTitle>Informacja o wdrożeniach</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p>
                  Część naszych Klientów korzysta z oprogramowania za VPN lub w sieciach wewnętrznych, co uniemożliwia
                  publiczne prezentowanie pełnej listy wszystkich wdrożeń.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Statystyki */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="border-t-[9px] border-[var(--pomarancz)] pt-4">
              <div className="mb-2 text-5xl font-[760] leading-none">7+</div>
              <div className="text-sm text-muted-foreground">Aktywnych wdrożeń</div>
            </div>
            <div className="border-t-[9px] border-[var(--pomarancz)] pt-4">
              <div className="mb-2 text-5xl font-[760] leading-none">4+</div>
              <div className="text-sm text-muted-foreground">Rodzaje instytucji</div>
            </div>
            <div className="border-t-[9px] border-[var(--pomarancz)] pt-4">
              <div className="mb-2 text-5xl font-[760] leading-none">{ROK_STARTU}</div>
              <div className="text-sm text-muted-foreground">Rozwijany od roku</div>
            </div>
            <div className="border-t-[9px] border-[var(--pomarancz)] pt-4">
              <div className="mb-2 text-5xl font-[760] leading-none">MIT</div>
              <div className="text-sm text-muted-foreground">Licencja open source, bez opłat licencyjnych</div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
