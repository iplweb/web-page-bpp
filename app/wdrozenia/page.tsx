import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Info, ExternalLink } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ROK_STARTU } from "@/lib/staz"
import { FEDERACJA, KLIENCI } from "./klienci"

export const metadata: Metadata = withSeo("/wdrozenia", {
  title: "Wdrożenia - Bibliografia Publikacji Pracowników",
  description: "Przykłady wdrożeń systemu BPP w polskich uczelniach i instytutach badawczych — uniwersytety, akademie i instytuty naukowe.",
})

type Klient = (typeof KLIENCI)[number]

function Naglowek({ klient }: { klient: Klient }) {
  return (
    <div className="flex items-center gap-5">
      <div className="grid h-20 w-20 shrink-0 place-items-center border border-border bg-white p-2">
        {klient.logo ? (
          <Image src={klient.logo} alt="" width={64} height={64} className="h-full w-full object-contain" />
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
        <ExternalLink className="ml-2 h-4 w-4" />
      </a>
    </Button>
  )
}

export default function WdrozeniaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <div className="container pb-24">
          {/* Header */}
          <div className="pas">
            <h1>Przykłady wdrożeń</h1>
            <p>
              System Bibliografia Publikacji Pracowników jest z powodzeniem wykorzystywany w polskich instytucjach
              naukowych do zarządzania dorobkiem naukowym.
            </p>
          </div>

          {/* Przykłady wdrożeń */}
          <ul className="mb-20 grid gap-x-14 md:grid-cols-2">
            {KLIENCI.map((k) => (
              <li key={k.nazwa} className="flex flex-col items-start border-t border-border py-9">
                <Naglowek klient={k} />
                <p className="mb-5 mt-4">{k.opis}</p>
                {k.adres && <Odwiedz klient={k} />}
              </li>
            ))}
          </ul>

          <section id="federacja" className="pasmo">
            <div className="uklad">
              <div>
                <h2>Instalacja federacyjna: UAFM i VIZJA</h2>
                <p>
                  Dwie uczelnie, jedna instalacja BPP. Każda ma własny adres, logo i swoje dane, a serwer, aktualizacje
                  i kopie zapasowe są wspólne.
                </p>
                <Link href="/mozliwosci#federacje" className="odsylacz mt-4 inline-block">
                  Federacje i wiele instytucji
                </Link>
              </div>
              <ul className="grid gap-6 sm:grid-cols-2">
                {FEDERACJA.map((k) => (
                  <li key={k.nazwa} className="flex flex-col items-start justify-between gap-6 bg-white p-6">
                    <Naglowek klient={k} />
                    <Odwiedz klient={k} />
                  </li>
                ))}
              </ul>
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
