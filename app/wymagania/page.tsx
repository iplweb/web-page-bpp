import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import Link from "next/link"
import { Globe, Laptop, Monitor, Server, Smartphone } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Zakladki } from "@/components/zakladki"
import { Footer } from "@/components/footer"
import { WymaganiaSerwera } from "@/components/wymagania-serwera"

export const metadata: Metadata = withSeo("/wymagania", {
  title: "Wymagania systemowe - Bibliografia Publikacji Pracowników",
  description:
    "Wymagania systemowe BPP: procesor, pamięć RAM i dysk z kalkulatorem, system operacyjny (zalecany Ubuntu GNU/Linux, Windows na życzenie, macOS do testów), przeglądarka.",
})

const SYSTEMY = [
  { icon: Server, nazwa: "Linux", ocena: "Zalecany.", opis: "Najlepiej Ubuntu GNU/Linux (64-bit). BPP działa w kontenerach Docker, więc uruchomisz je także na innych dystrybucjach." },
  { icon: Monitor, nazwa: "Windows", ocena: "Jeśli jest to konieczne.", opis: "Wdrożymy BPP także na nim, ale wdrożenie i utrzymanie są wtedy droższe." },
  { icon: Laptop, nazwa: "macOS", ocena: "Do testów i demonstracji.", opis: "Nie na serwer uczelni." },
]

const UZYTKOWNICY = [
  { icon: Globe, nazwa: "Przeglądarka WWW", opis: "Każda nowoczesna. Na komputerach niczego się nie instaluje." },
  { icon: Smartphone, nazwa: "Telefon i tablet", opis: "Z systemem iOS albo Android." },
]

export default function WymaganiaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container pb-24">
          <div className="pas">
          <h1>Wymagania systemowe</h1>
          <p>
            Wybierz wielkość bazy, łączny rozmiar plików i funkcje dodatkowe — wymagania serwera przeliczą się same. Gotowy opis skopiujesz jednym przyciskiem.
          </p>
          </div>

          <Zakladki />

          <section id="serwer" className="mb-24">
            <h2 className="mb-10">Serwer</h2>
            <WymaganiaSerwera />
          </section>

          <section id="system" className="uklad mb-20 border-t border-border pt-14">
            <h2>System operacyjny</h2>
            <ul className="spis">
              {SYSTEMY.map(({ icon: Icon, nazwa, ocena, opis }) => (
                <li key={nazwa}>
                  <h3 className="flex items-center gap-4">
                    <Icon className="h-9 w-9 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
                    {nazwa}
                  </h3>
                  <p>
                    <strong>{ocena}</strong> {opis}
                  </p>
                </li>
              ))}
              <li className="!block">
                Instrukcje dla każdego systemu są na stronie{" "}
                <Link href="/zrodla" className="odsylacz">
                  Pobierz BPP
                </Link>
                .
              </li>
            </ul>
          </section>

          <section id="uzytkownicy" className="uklad border-t border-border pt-14">
            <h2>Użytkownicy</h2>
            <ul className="grid gap-10 sm:grid-cols-2">
              {UZYTKOWNICY.map(({ icon: Icon, nazwa, opis }) => (
                <li key={nazwa}>
                  <span className="znak">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3 className="mt-4">{nazwa}</h3>
                  <p className="mt-1">{opis}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
