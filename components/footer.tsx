import Link from "next/link"
import Image from "next/image"
import { COMPANY, COMPANY_LINE } from "@/lib/company"

export function Footer() {
  const rok = new Date().getFullYear()

  return (
    <footer className="bg-[var(--braz)] text-white">
      <h2 className="sr-only">Stopka serwisu</h2>
      <div className="container pb-14 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          <div className="space-y-4">
            <Image
              src="/images/logo-bpp-biale.svg"
              alt="Bibliografia Publikacji Pracowników"
              width={200}
              height={40}
              className="h-auto w-[170px]"
            />
            <p className="text-sm">
              System bibliograficzny klasy CRIS do katalogowania publikacji pracowników jednostek naukowych.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-base">System</h3>
            <ul className="text-sm">
              <li>
                <Link href="/o-systemie" className="inline-block py-1 hover:underline">
                  O systemie
                </Link>
              </li>
              <li>
                <Link href="/mozliwosci" className="inline-block py-1 hover:underline">
                  Możliwości
                </Link>
              </li>
              <li>
                <Link href="/wyszukiwanie-ai" className="inline-block py-1 hover:underline">
                  Wyszukiwanie AI
                </Link>
              </li>
              <li>
                <Link href="/rozmowa-z-baza" className="inline-block py-1 hover:underline">
                  Rozmowa z bazą (AI)
                </Link>
              </li>
              <li>
                <Link href="/bpp-ai" className="inline-block py-1 hover:underline">
                  Asystent AI (serwer MCP)
                </Link>
              </li>
              <li>
                <Link href="/demo" className="inline-block py-1 hover:underline">
                  Serwis demo
                </Link>
              </li>
              <li>
                <Link href="/wymagania" className="inline-block py-1 hover:underline">
                  Wymagania systemowe
                </Link>
              </li>
              <li>
                <Link href="/bezpieczenstwo" className="inline-block py-1 hover:underline">
                  Bezpieczeństwo i RODO
                </Link>
              </li>
              <li>
                <Link href="/wdrozenia" className="inline-block py-1 hover:underline">
                  Przykłady wdrożeń
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-base">Wdrożenie</h3>
            <ul className="text-sm">
              <li>
                <Link href="/cennik" className="inline-block py-1 hover:underline">
                  Cennik
                </Link>
              </li>
              <li>
                <Link href="/przetargi" className="inline-block py-1 hover:underline">
                  Przetargi i wnioski
                </Link>
              </li>
              <li>
                <Link href="/harmonogram" className="inline-block py-1 hover:underline">
                  Harmonogram wdrożenia
                </Link>
              </li>
              <li>
                <Link href="/harmonogram#migracja" className="inline-block py-1 hover:underline">
                  Migracja danych
                </Link>
              </li>
              <li>
                <Link href="/kwestionariusz" className="inline-block py-1 hover:underline">
                  Kwestionariusz
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="inline-block py-1 hover:underline">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-base">Zasoby</h3>
            <ul className="text-sm">
              <li>
                <Link href="/zrodla" className="inline-block py-1 hover:underline">
                  Pobierz BPP
                </Link>
              </li>
              <li>
                <Link href="/dane-z-pbn" className="inline-block py-1 hover:underline">
                  Dane z PBN i POL-on
                </Link>
              </li>
              <li>
                <Link href="/deweloperzy" className="inline-block py-1 hover:underline">
                  Kod źródłowy
                </Link>
              </li>
              <li>
                <a
                  href="https://iplweb.github.io/bpp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 hover:underline"
                >
                  Dokumentacja
                </a>
              </li>
              <li>
                <Link href="/kontakt" className="inline-block py-1 hover:underline">
                  Wsparcie
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <Link href="https://www.iplweb.pl/" target="_blank" rel="noopener noreferrer">
              <h3 className="mb-3 text-base hover:underline">Wsparcie komercyjne</h3>
            </Link>
            <div className="space-y-4">
              <Link href="https://www.iplweb.pl/" target="_blank" rel="noopener noreferrer">
                <Image
                  src="/images/logo-iplweb.webp"
                  alt="IPLWeb - oddychamy internetem"
                  width={150}
                  height={30}
                  className="h-11 w-auto brightness-[2.1] grayscale"
                />
              </Link>
              <p className="text-xs">Profesjonalne wsparcie i rozwój oprogramowania</p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-sm">
          <p suppressHydrationWarning>
            &copy; 2004-{rok} Bibliografia Publikacji Pracowników. Oprogramowanie na licencji MIT.
          </p>
          <p className="mt-2 max-w-[100ch] text-xs">
            Web of Science® jest znakiem towarowym Clarivate, PubMed® — U.S. Department of Health and Human
            Services, Primo® — Ex Libris. Pozostałe nazwy produktów i usług należą do ich właścicieli. Wymienione
            nazwy służą wyłącznie do opisu współpracy systemów; BPP nie jest powiązane z ich właścicielami. Dostęp do danych z
            płatnych baz wymaga własnej subskrypcji instytucji. Niektóre funkcje sztucznej inteligencji wymagają własnego
            modelu językowego albo abonamentu u jego dostawcy.
          </p>
          <p className="mt-2">
            {COMPANY_LINE} ·{" "}
            <a href={`mailto:${COMPANY.email}`} className="underline underline-offset-4">
              {COMPANY.email}
            </a>{" "}
            ·{" "}
            <Link href="/prywatnosc" className="underline underline-offset-4">
              Polityka prywatności
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
