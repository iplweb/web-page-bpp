import Link from "next/link"
import Image from "next/image"
import { COMPANY, COMPANY_LINE } from "@/lib/company"

export function Footer() {
  const rok = new Date().getFullYear()

  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          <div className="space-y-4">
            <Image
              src="/images/logo-bpp.webp"
              alt="Bibliografia Publikacji Pracowników"
              width={200}
              height={40}
              className="h-10 w-auto"
            />
            <p className="text-sm text-muted-foreground">
              System bibliograficzny klasy CRIS do katalogowania publikacji pracowników jednostek naukowych.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">System</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/o-systemie" className="text-muted-foreground hover:text-foreground">
                  O systemie
                </Link>
              </li>
              <li>
                <Link href="/mozliwosci" className="text-muted-foreground hover:text-foreground">
                  Możliwości
                </Link>
              </li>
              <li>
                <Link href="/wyszukiwanie-ai" className="text-muted-foreground hover:text-foreground">
                  Wyszukiwanie AI
                </Link>
              </li>
              <li>
                <Link href="/bpp-ai" className="text-muted-foreground hover:text-foreground">
                  Asystent AI (serwer MCP)
                </Link>
              </li>
              <li>
                <Link href="/demo" className="text-muted-foreground hover:text-foreground">
                  Serwis demo
                </Link>
              </li>
              <li>
                <Link href="/wymagania" className="text-muted-foreground hover:text-foreground">
                  Wymagania systemowe
                </Link>
              </li>
              <li>
                <Link href="/bezpieczenstwo" className="text-muted-foreground hover:text-foreground">
                  Bezpieczeństwo i RODO
                </Link>
              </li>
              <li>
                <Link href="/wdrozenia" className="text-muted-foreground hover:text-foreground">
                  Przykłady wdrożeń
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Wdrożenie</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/cennik" className="text-muted-foreground hover:text-foreground">
                  Cennik
                </Link>
              </li>
              <li>
                <Link href="/przetargi" className="text-muted-foreground hover:text-foreground">
                  Przetargi i wnioski
                </Link>
              </li>
              <li>
                <Link href="/harmonogram" className="text-muted-foreground hover:text-foreground">
                  Harmonogram wdrożenia
                </Link>
              </li>
              <li>
                <Link href="/harmonogram#migracja" className="text-muted-foreground hover:text-foreground">
                  Migracja danych
                </Link>
              </li>
              <li>
                <Link href="/kwestionariusz" className="text-muted-foreground hover:text-foreground">
                  Kwestionariusz
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="text-muted-foreground hover:text-foreground">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Zasoby</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/zrodla" className="text-muted-foreground hover:text-foreground">
                  Pobierz BPP
                </Link>
              </li>
              <li>
                <Link href="/dane-z-pbn" className="text-muted-foreground hover:text-foreground">
                  Dane z PBN
                </Link>
              </li>
              <li>
                <Link href="/deweloperzy" className="text-muted-foreground hover:text-foreground">
                  Kod źródłowy
                </Link>
              </li>
              <li>
                <a
                  href="https://iplweb.github.io/bpp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Dokumentacja
                </a>
              </li>
              <li>
                <Link href="/kontakt" className="text-muted-foreground hover:text-foreground">
                  Wsparcie
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <Link href="https://www.iplweb.pl/" target="_blank" rel="noopener noreferrer">
              <h3 className="font-semibold mb-4 hover:text-amber-600 transition-colors">Wsparcie komercyjne</h3>
            </Link>
            <div className="space-y-4">
              <Link href="https://www.iplweb.pl/" target="_blank" rel="noopener noreferrer">
                <Image
                  src="/images/logo-iplweb.webp"
                  alt="IPLWeb - oddychamy internetem"
                  width={150}
                  height={30}
                  className="h-8 w-auto hover:opacity-80 transition-opacity"
                />
              </Link>
              <p className="text-xs text-muted-foreground">Profesjonalne wsparcie i rozwój oprogramowania</p>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p suppressHydrationWarning>
            &copy; 2004-{rok} Bibliografia Publikacji Pracowników. Oprogramowanie na licencji MIT.
          </p>
          <p className="mt-2 text-xs">
            Web of Science® jest znakiem towarowym Clarivate, PubMed® — U.S. Department of Health and Human
            Services, Primo® — Ex Libris. Pozostałe nazwy produktów i usług należą do ich właścicieli. Wymienione
            nazwy służą wyłącznie do opisu współpracy systemów; BPP nie jest powiązane z ich właścicielami. Dostęp do danych z płatnych baz wymaga własnej subskrypcji instytucji.
          </p>
          <p className="mt-2">
            {COMPANY_LINE} ·{" "}
            <a href={`mailto:${COMPANY.email}`} className="hover:text-amber-600 transition-colors">
              {COMPANY.email}
            </a>{" "}
            ·{" "}
            <Link href="/prywatnosc" className="hover:text-amber-600 transition-colors">
              Polityka prywatności
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
