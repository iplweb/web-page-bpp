import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { BookingLink } from "@/components/booking-link"
import { Navigation } from "@/components/navigation"
import { Powieksz } from "@/components/powieksz"
import { PdfDoRekordu } from "@/components/pdf-do-rekordu"
import { Zakladki } from "@/components/zakladki"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = withSeo("/odczyt-pdf", {
  title: "Import publikacji z pliku PDF - Bibliografia Publikacji Pracowników",
  description:
    "Przeciągnij plik PDF z pracą, a BPP sam odczyta tytuł, autorów z afiliacjami, DOI, czasopismo, streszczenie i słowa kluczowe. Technologia GROBID, działa na serwerze uczelni.",
})

function Zrzut({ src, width, height, alt, podpis }: { src: string; width: number; height: number; alt: string; podpis: string }) {
  return (
    <figure>
      <Powieksz src={src} alt={alt} width={width} height={height}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 1024px) 100vw, 760px"
          quality={90}
          className="h-auto w-full border border-[var(--input)]"
        />
      </Powieksz>
      <figcaption className="mt-3">{podpis}</figcaption>
    </figure>
  )
}

export default function OdczytPdfPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container pb-24">
          <div className="pas overflow-x-clip lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14 lg:!pb-0">
            <div className="lg:pb-16">
              <h1>Import publikacji z pliku PDF</h1>
              <p className="!text-2xl !font-semibold !leading-snug">Przeciągnij plik — dane pracy wpiszą się same.</p>
              <p>
                BPP odczytuje tytuł, autorów z afiliacjami, DOI, czasopismo, streszczenie i słowa kluczowe. Nie trzeba
                niczego przepisywać ręcznie.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href="#przyklad">Zobacz na przykładzie</a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/demo">Zamów serwis demo</Link>
                </Button>
              </div>
            </div>
            <div className="mt-10 lg:mt-0 lg:h-0 lg:min-h-full">
              <div className="bg-white p-2 shadow-[-14px_0_0_var(--rdza)] max-lg:ml-3.5 lg:h-full">
                <Image
                  src="/images/odczyt-pdf/masz-plik.webp"
                  alt="Formularz „Zgłoś publikację” w BPP: pytanie „Masz plik PDF pracy?” i przycisk „Wskaż plik PDF”"
                  width={940}
                  height={465}
                  priority
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>
          <Zakladki />

          <section id="przyklad" className="mb-24">
            <h2>Od pliku do rekordu</h2>
            <p className="mb-10">Wskaż pole, a zobaczysz, skąd BPP wziął dane.</p>
            <PdfDoRekordu />
          </section>

          <section id="autor" className="uklad mb-24 border-t border-border pt-14">
            <div>
              <h2>Autor zgłasza pracę plikiem</h2>
              <ul className="kwadraty mt-5">
                <li>W formularzu „Zgłoś publikację” zaczyna od pliku PDF.</li>
                <li>Po chwili widzi tytuł, rok i autorów. Sprawdza je i poprawia, jeśli trzeba.</li>
                <li>Plik dołącza się do zgłoszenia, które trafia do biblioteki.</li>
                <li>Bez pliku wypełni formularz ręcznie.</li>
              </ul>
              <a
                href="https://iplweb.github.io/bpp/uzytkownik/zgloszenie-publikacji/"
                target="_blank"
                rel="noopener noreferrer"
                className="odsylacz mt-5 inline-block"
              >
                Zgłaszanie publikacji w dokumentacji
              </a>
            </div>
            <Zrzut
              src="/images/odczyt-pdf/zgloszenie-dane.webp"
              width={1600}
              height={590}
              alt="Zgłoszenie po odczytaniu pliku: tytuł, rok i autorzy pracy, rozpoznani w bazie BPP"
              podpis="Zgłoszenie z tego samego artykułu: trzej autorzy rozpoznani w bazie."
            />
          </section>

          <section id="redaktor" className="uklad mb-24 border-t border-border pt-14">
            <div>
              <h2>Redaktor ma od razu dopasowanych autorów</h2>
              <ul className="kwadraty mt-5">
                <li>Plik można upuścić w dowolnym miejscu okna importera publikacji.</li>
                <li>Autorzy z pliku łączą się z osobami w bazie, z jednostką i dyscypliną.</li>
                <li>Gdy w pliku jest DOI, brakujące dane uzupełnią Crossref i PBN.</li>
              </ul>
              <a
                href="https://iplweb.github.io/bpp/redaktor/importer-publikacji/"
                target="_blank"
                rel="noopener noreferrer"
                className="odsylacz mt-5 inline-block"
              >
                Importer publikacji w dokumentacji
              </a>
            </div>
            <Zrzut
              src="/images/odczyt-pdf/importer-autorzy.webp"
              width={1600}
              height={1313}
              alt="Importer publikacji, krok „Autorzy”: trzej autorzy z pliku dopasowani do osób w bazie, z jednostkami"
              podpis="Zrzuty z bazy demonstracyjnej. Artykuł i osoby są zmyślone."
            />
          </section>

          <section id="technologia" className="pasmo">
            <div className="grid gap-12 md:grid-cols-2">
              <div>
                <h2>Plik zostaje na serwerze uczelni</h2>
                <p>
                  Odczyt odbywa się na Waszym serwerze. Plik PDF nie jest wysyłany do żadnej zewnętrznej usługi — do
                  Crossref i PBN trafia tylko odczytany numer DOI.
                </p>
                <p className="mt-4">
                  Pracę wykonuje <strong>GROBID</strong>: otwarte oprogramowanie (licencja Apache 2.0), które rozpoznaje
                  budowę artykułów naukowych za pomocą uczenia maszynowego. Działa jako osobna usługa obok BPP.
                </p>
              </div>
              <div id="wymagania">
                <h2>Czego potrzebuje</h2>
                <p className="!mt-5 text-5xl font-[760] leading-none [font-stretch:88%]">+5 GB RAM</p>
                <p className="mt-3 text-5xl font-[760] leading-none [font-stretch:88%]">+4 GB dysku</p>
                <p className="mt-5">Funkcja jest opcjonalna, włącza ją administrator.</p>
                <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                  <Link href="/wymagania" className="odsylacz">
                    Policz wymagania serwera
                  </Link>
                  <a
                    href="https://iplweb.github.io/bpp/administrator/odczyt-pdf-grobid/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="odsylacz"
                  >
                    Konfiguracja w dokumentacji
                  </a>
                </p>
              </div>
            </div>
          </section>

          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <BookingLink>Umów rozmowę</BookingLink>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
