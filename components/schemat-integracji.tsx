import { Fragment } from "react"
import Image from "next/image"
import Link from "next/link"

type Pozycja = { nazwa: string; href: string; ai?: boolean }

const INTEGRACJE = "/mozliwosci#integracje"

const WEJSCIE: Pozycja[] = [
  { nazwa: "Zgłoszenia przez formularz", href: "/mozliwosci#zgloszenia" },
  { nazwa: "PBN", href: "/dane-z-pbn" },
  { nazwa: "CrossRef", href: INTEGRACJE },
  { nazwa: "Web of Science", href: INTEGRACJE },
  { nazwa: "DSpace", href: INTEGRACJE },
]

const WYJSCIE: Pozycja[] = [
  { nazwa: "PBN", href: INTEGRACJE },
  { nazwa: "OAI-PMH", href: INTEGRACJE },
  { nazwa: "API", href: INTEGRACJE },
  { nazwa: "Serwer MCP → model językowy", href: "/bpp-ai", ai: true },
  { nazwa: "DSpace", href: INTEGRACJE },
  { nazwa: "Raporty dla Uczelni", href: "/mozliwosci#raporty" },
  { nazwa: "Ewaluacja z optymalizacją", href: "/metryki-ewaluacyjne" },
  { nazwa: "Wizualizacje", href: "/mozliwosci#raporty" },
  { nazwa: "Profile naukowców", href: "/mozliwosci#wykazy-dorobku" },
  { nazwa: "Strona WWW instytucji", href: "/mozliwosci#dostep-webowy" },
]

const WYSZUKIWANIE: Pozycja[] = [
  { nazwa: "Zapytania QL", href: "/mozliwosci#interfejs" },
  { nazwa: "Pełny tekst", href: "/mozliwosci#interfejs" },
  { nazwa: "Formularz GUI", href: "/mozliwosci#interfejs" },
  { nazwa: "Przeglądanie", href: "/mozliwosci#dostep-webowy" },
  { nazwa: "Język naturalny (LLM)", href: "/wyszukiwanie-ai", ai: true },
  { nazwa: "Sztuczna inteligencja (MCP)", href: "/bpp-ai", ai: true },
]

const WYSOKOSC = 560
const KOLORY = ["#f7931e", "#2a1204", "#c94f12", "#1f5f8b"]

/** Wstęgi łączące `ile` pozycji listy ze środkiem schematu. */
function Wstegi({ ile, wyjscie, odstep }: { ile: number; wyjscie?: boolean; odstep: number }) {
  return (
    <svg
      viewBox={`0 0 340 ${WYSOKOSC}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      fill="none"
      strokeWidth="9"
    >
      {Array.from({ length: ile }, (_, i) => {
        const pozycja = (WYSOKOSC * (i + 0.5)) / ile
        const srodek = WYSOKOSC / 2 + (i - (ile - 1) / 2) * odstep
        const [od, doY] = wyjscie ? [srodek, pozycja] : [pozycja, srodek]
        return <path key={i} d={`M0 ${od}C190 ${od} 150 ${doY} 340 ${doY}`} stroke={KOLORY[i % KOLORY.length]} />
      })}
    </svg>
  )
}

function Lista({ pozycje, className }: { pozycje: Pozycja[]; className?: string }) {
  return (
    <ul className={className}>
      {pozycje.map(({ nazwa, href, ai }) => (
        <li key={nazwa}>
          <Link href={href} className={ai ? "schemat-ai" : "odsylacz"}>
            {nazwa}
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** Schemat wymiany danych: wejście, BPP, wyjście i wyszukiwanie. Każda pozycja jest odnośnikiem. */
export function SchematIntegracji() {
  return (
    <Fragment>
      <div className="schemat mt-10 lg:mt-24">
        <div className="wejscie">
          <h3 className="podpis">Wejście</h3>
          <Lista pozycje={WEJSCIE} />
        </div>
        <Wstegi ile={WEJSCIE.length} odstep={16} />
        <div className="hub">
          <Image src="/images/logo-bpp-large.webp" alt="" width={600} height={200} className="h-auto w-full" />
          <p className="mt-3 font-semibold">Centralny hub informacji naukowej</p>
          <p className="mt-1">przyjmowanie · obróbka · redystrybucja</p>
        </div>
        <Wstegi ile={WYJSCIE.length} wyjscie odstep={11} />
        <div className="wyjscie">
          <h3 className="podpis">Wyjście</h3>
          <Lista pozycje={WYJSCIE} />
        </div>
      </div>
      <div className="uklad mt-9 border-t-[9px] border-[var(--pomarancz)] pt-6">
        <h3>Wyszukiwanie</h3>
        <Lista pozycje={WYSZUKIWANIE} className="grid grid-cols-1 gap-x-6 gap-y-3 font-semibold sm:grid-cols-2 xl:grid-cols-3" />
      </div>
    </Fragment>
  )
}
