"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Check, FileDown, Phone, X } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { COMPANY, COMPANY_LINE } from "@/lib/company"
import { ExitPopup } from "./exit-popup"
import { BookingLink } from "@/components/booking-link"
import { KosztCalkowity } from "@/components/koszt-calkowity"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"

// Non-linear slider: every 1 000 zł up to 90 000, then every 5 000 up to 300 000.
// On a linear scale all the thresholds would fit in the first fifth of the track.
const STEPS = [
  ...Array.from({ length: 91 }, (_, i) => i * 1000),
  ...Array.from({ length: 42 }, (_, i) => 95_000 + i * 5000),
]
const START = STEPS.indexOf(45_000)

const zl = (n: number) => `${n.toLocaleString("pl-PL")} zł`

type Action = "download" | "demo" | "write" | "book"

type Tier = {
  // Highest budget (inclusive) this answer applies to.
  upTo: number
  // Slider position used by the shortcut button.
  shortcut: number
  label: string
  title: string
  lead: string
  body: string[]
  // Cheaper tier whose scope this one includes; shown as the heading of the list.
  includes?: string
  points: string[]
  samples?: {
    caption: string
    href: string
    linkText: string
    // Open images in a pop-up on this page instead of following the link.
    popup?: boolean
    images: { src: string; label: string }[]
  }
  // Shown right below the list.
  note?: string
  projects?: { lead: string; items: { name: string; href: string; text: string }[] }
  actions: Action[]
}

const DSPACE_SAMPLES: Tier["samples"] = {
  popup: true,
  caption: "Przykładowy raport AI z repozytorium DSpace, dane zanonimizowane",
  href: "https://dspace.iplweb.pl/#reports",
  linkText: "Zobacz więcej na dspace.iplweb.pl",
  images: [
    { src: "/images/cennik/dspace-raport-ai-1.webp", label: "Repozytorium w liczbach" },
    { src: "/images/cennik/dspace-raport-ai-2.webp", label: "Depozyty rok po roku" },
    { src: "/images/cennik/dspace-raport-ai-3.webp", label: "Otwarty dostęp w kolekcjach" },
    { src: "/images/cennik/dspace-raport-ai-4.webp", label: "Mapa tematów" },
  ],
}

const EVALUATION_SAMPLES: NonNullable<Tier["samples"]> = {
  caption: "Zrzuty ekranu i raport z BPP, dane fikcyjne",
  href: "/metryki-ewaluacyjne",
  linkText: "Więcej o metrykach ewaluacyjnych",
  images: [
    { src: "/images/ewaluacja/tabela-metryk.webp", label: "Metryki autorów" },
    { src: "/images/ewaluacja/szczegoly-autora.webp", label: "Szczegóły autora" },
    { src: "/images/ewaluacja/wykorzystanie-slotow.webp", label: "Wykorzystanie slotów" },
    { src: "/images/ewaluacja/raport-pdf-2.webp", label: "Raport dla kierownika jednostki" },
  ],
}

const TIERS: Tier[] = [
  {
    upTo: 0,
    shortcut: 0,
    label: "0 zł",
    title: "Wystarczy. BPP kosztuje dokładnie tyle.",
    lead: "Otwarty kod na licencji MIT. Bez opłat licencyjnych.",
    body: [
      "Pobierasz ten sam system, z którego korzystają uczelnie i instytuty, instalujesz na swoim serwerze i używasz, ile chcesz.",
      "Wersja za 0 zł nie jest w niczym okrojona. Ma ten sam serwer MCP dla asystentów AI co instalacje z opieką: pod adresem bpp.twoja-instalacja.pl/mcp/ jest instrukcja połączenia. U nas płaci się za opiekę i pomoc, a nie za odblokowanie funkcji.",
      "Jeśli masz w zespole osobę, która lubi serwery, to naprawdę wszystko, czego potrzebujesz. Instalacja jest opisana w dokumentacji, a o resztę zapytasz społeczność.",
    ],
    points: [
      "Dostajesz: cały system z metrykami ewaluacyjnymi, dokumentację i społeczność na GitHub Discussions",
      "Dajesz: serwer i kogoś z IT, kto zadba o instalację, aktualizacje i kopie zapasowe",
      "Dla kogo: instytucje z własnym, chętnym działem IT",
    ],
    projects: {
      lead: "Nie masz budżetu? Masz za to całe BPP. A frajda z korzystania z naprawdę otwartego oprogramowania polega na czymś innym. Proszę, oto kod BPP, społeczność i projekty, dzięki którym podłączysz BPP lub DSpace do sztucznej inteligencji. Też za 0 zł, na licencji MIT:",
      items: [
        { name: "bpp", href: "https://github.com/iplweb/bpp", text: "kod źródłowy BPP" },
        { name: "discussions", href: "https://github.com/iplweb/bpp/discussions", text: "pytania i pomysły społeczności na GitHub Discussions" },
        { name: "bpp-mcp", href: "https://github.com/iplweb/bpp-mcp", text: "serwer MCP dla BPP, także gdy serwer jest tylko w intranecie" },
        { name: "dspace-mcp", href: "https://github.com/mpasternak/dspace-mcp", text: "wyszukiwanie, czytanie i streszczanie repozytorium DSpace 7 lub nowszego (tylko odczyt)" },
        { name: "dspace-mcp-write", href: "https://github.com/mpasternak/dspace-mcp-write", text: "deponowanie prac i edycja metadanych w DSpace 7 lub nowszym" },
        { name: "oai-pmh-mcp", href: "https://github.com/mpasternak/oai-pmh-mcp", text: "dowolne repozytorium z OAI-PMH: DSpace, dLibra, EPrints i inne" },
      ],
    },
    actions: ["download", "demo", "book"],
  },
  {
    upTo: 24_999,
    shortcut: 15_000,
    label: "poniżej 25 tys.",
    title: "Na dobry start wystarczy. Na stałą opiekę jeszcze nie.",
    lead: "Stawiamy na stałą współpracę.",
    body: [
      "BPP stale się rozwija: przybywa funkcji, raportów i integracji, a zmiany przepisów są uwzględniane w aktualizacjach. Przy stałej współpracy dostajesz to wszystko na bieżąco, od ludzi, którzy znają Twoją uczelnię. Szkoda z tego rezygnować.",
      "Jeśli mimo to potrzebujesz jednej konkretnej rzeczy, umów rozmowę. Powiemy szczerze, czy ma to sens, czy lepiej poczekać i zaplanować stałą opiekę w kolejnym budżecie.",
    ],
    points: [
      "System nadal masz za 0 zł, z dokumentacją i społecznością",
      "Jednorazowa pomoc techniczna bądź instalacja i jedno szkolenie, bez opieki technicznej: do uzgodnienia",
      "Dla kogo: instytucje, które muszą dobrze zacząć",
    ],
    note: "Tak, oprogramowanie nie jest w żaden sposób okrojone czy limitowane, a konfiguracja jest opisana w dokumentacji. Jeżeli poprawnie je skonfigurujesz, możesz szacować wyniki ewaluacji, pobierać prace z PBN i podpinać sztuczną inteligencję do swojego repozytorium już dziś.",
    actions: ["book", "download"],
  },
  {
    upTo: 29_999,
    shortcut: 25_000,
    label: "25–30 tys.",
    title: "Ty dbasz o bibliografię, my o całą resztę.",
    lead: "Instalacja, wdrożenie i roczna opieka w jednej cenie. Od tej kwoty zaczyna się stała współpraca.",
    body: [
      "BPP działa, a Ty nie musisz o tym myśleć. Nowe wersje i kopie zapasowe są po naszej stronie.",
      "Na co dzień prawie nas nie widać, i o to chodzi. Masz regularne aktualizacje, także po zmianach przepisów, i kontakt do autora, gdy chcesz o coś zapytać.",
    ],
    points: [
      "W cenie opieki: instalacja, wdrożenie i konwersja danych z dotychczasowego systemu",
      "Opieka nad BPP i serwerem",
      "Kopie zapasowe",
      "Regularne aktualizacje, także po zmianach przepisów",
      "Dla kogo: instytucje, które pracują samodzielnie i chcą mieć regularnie aktualizowany system",
    ],
    actions: ["book", "write"],
  },
  {
    upTo: 39_999,
    shortcut: 35_000,
    label: "30–40 tys.",
    title: "PBN przysłał zagadkę? Rozwiążemy ją razem.",
    lead: "BPP wysyła dane prosto do PBN. Jeśli PBN ma na ich temat własne zdanie, pomożemy ustalić, co poprawić.",
    body: [
      "Sprawozdanie do jutra, a PBN odpowiada komunikatem, nad którym trzeba się zastanowić? Prześlij go nam: pomożemy go odczytać i znaleźć, co się nie zgadza.",
      "Do tego szkolenia, dzięki którym zespół wyciąga z BPP jeszcze więcej, nowe funkcje po uzgodnieniu zakresu i pierwsze kroki z asystentem AI.",
    ],
    includes: "25–30 tys.",
    points: [
      "Wsparcie w ewaluacji, raportach i rozliczeniach z PBN",
      "Szkolenia dla bibliotekarzy",
      "Rozwój systemu pod Twoje potrzeby, po uzgodnieniu zakresu",
      "Pomoc w czytaniu metryk ewaluacyjnych i liczby N",
      "Dla kogo: biblioteki, które pracują w BPP na co dzień",
    ],
    actions: ["book", "write"],
  },
  {
    upTo: 49_999,
    shortcut: 45_000,
    label: "40–50 tys.",
    title: "Premium AI. Zapytaj bibliografię po polsku, odpowie.",
    lead: "„Przygotuj sylwetkę naukową prof. Nowak”. Asystent przygotuje szkic, Ty go sprawdzisz.",
    body: [
      "Rektor prosi o zestawienie na popołudnie? Zamiast klikać filtry i sklejać arkusze, pytasz zwykłym zdaniem: kto u nas publikuje w otwartym dostępie, które prace z ostatnich dwóch lat nie mają dyscypliny, jak wygląda gotowość do ewaluacji.",
      "Asystent korzysta z danych Twojego BPP i widzi tylko to, do czego Ty masz dostęp: bez logowania dane publiczne, po zalogowaniu tyle, ile Twoje konto. A my pomagamy go podłączyć, uczymy, jak pytać i jak czytać odpowiedzi. Subskrypcję usługi AI zapewnia uczelnia.",
    ],
    includes: "30–40 tys.",
    points: [
      "Asystent AI (np. Claude, ChatGPT, Copilot, Gemini) połączony z Twoją bibliografią",
      "Szkolenia i warsztaty dla bibliotekarzy i naukowców",
      "Gotowe scenariusze: sylwetka naukowca, sylwetka jednostki, ewaluacja",
      "Dla kogo: uczelnie, które chcą swoje dane o cokolwiek zapytać",
    ],
    samples: {
      caption: "Przykładowe odpowiedzi asystenta, nazwiska zmyślone",
      href: "/bpp-ai#przyklady",
      linkText: "Zobacz pytania i pełne raporty",
      images: [
        { src: "/images/bpp-ai/sylwetka_naukowca_demo.webp", label: "Sylwetka naukowca" },
        { src: "/images/bpp-ai/sylwetka_jednostki.webp", label: "Sylwetka jednostki" },
        { src: "/images/bpp-ai/pytanie1_open_access.webp", label: "Otwarty dostęp w jednostkach" },
      ],
    },
    actions: ["book", "write"],
  },
  {
    upTo: 69_999,
    shortcut: 60_000,
    label: "50–70 tys.",
    title: "Masz już DSpace? Zajmiemy się obydwoma.",
    lead: "Bibliografia i istniejące repozytorium pod jedną opieką. BPP wysyła prace do DSpace.",
    body: [
      "Masz repozytorium i chcesz, żeby było tak samo zadbane jak Twoja bibliografia? Przejmujemy opiekę nad DSpace, a Ty masz oba systemy w jednych rękach.",
      "Dostajesz pełną opiekę nad BPP z asystentem AI i stałą opiekę nad działającym DSpace: jeden kontakt zamiast dwóch. Nie masz jeszcze repozytorium? Zajrzyj o próg wyżej albo zostań przy samym Premium AI, a różnicę zachowaj na później.",
    ],
    includes: "40–50 tys.",
    points: [
      "Stała opieka nad istniejącym repozytorium DSpace",
      "Asystent AI dla repozytorium (serwer MCP, DSpace 7 lub nowszy)",
      "BPP wysyła rekordy do DSpace: metadane i jawne pliki, do właściwej kolekcji; ponowna wysyłka aktualizuje rekord bez duplikatów",
      "Dla kogo: uczelnie, które repozytorium już mają, a nie mają kogoś, kto się nim zajmie",
    ],
    samples: DSPACE_SAMPLES,
    actions: ["book", "write"],
  },
  {
    upTo: 90_000,
    shortcut: 80_000,
    label: "70–90 tys.",
    title: "Oferta łączona z oprogramowaniem DSpace.",
    lead: "Bibliografia i repozytorium od jednego wykonawcy. BPP wysyła prace do DSpace.",
    body: [
      "BPP wie, co opublikowano. DSpace przechowuje same prace: artykuły, rozprawy, raporty, materiały konferencyjne. Razem tworzą całość, w której opisu nie trzeba wpisywać dwa razy.",
      "Prace trafiają z BPP prosto do repozytorium. Jeden zespół i jedna rozmowa o obu systemach.",
      "Sztuczna inteligencja działa też w DSpace. Przez serwer MCP asystent (np. Claude, ChatGPT) przeszukuje repozytorium zwykłym językiem, streszcza pełne teksty, przygotowuje sylwetki autorów i raporty o całym zasobie. Tylko odczyt i tylko dane publiczne: pliki objęte embargiem pozostają niedostępne. Subskrypcję usługi AI zapewnia uczelnia.",
    ],
    includes: "40–50 tys.",
    points: [
      "Uruchomienie repozytorium DSpace 10 i opieka nad nim",
      "Serwer MCP: asystent AI dla repozytorium",
      "BPP wysyła rekordy do DSpace: metadane i jawne pliki, do właściwej kolekcji; ponowna wysyłka aktualizuje rekord bez duplikatów",
      "Migracja ze starego repozytorium, ORCID, DOI, OpenAIRE: do uzgodnienia",
      "Dla kogo: uczelnie, które chcą mieć otwarty dostęp poukładany raz, a dobrze",
    ],
    note: "Szacunek: BPP z asystentem AI 40–50 tys. zł, a DSpace dodatkowo 30–40 tys. zł, zależnie od zakresu.",
    samples: DSPACE_SAMPLES,
    actions: ["book", "write"],
  },
  {
    upTo: Number.POSITIVE_INFINITY,
    shortcut: 100_000,
    label: "ponad 90 tys.",
    title: "Schowaj resztę.",
    lead: "Na samo BPP z DSpace tyle nie potrzeba. Na większy projekt: porozmawiajmy.",
    body: [
      "Pytamy o budżet, żeby wiedzieć, co zaproponować. Cena i tak zależy od zakresu prac. Resztę wydaj na bazy, których potrzebują Twoi naukowcy.",
      "Co innego, gdy masz w planach coś większego: kilka uczelni naraz, przeniesienie danych z wielu systemów, nietypową integrację. Wtedy umów rozmowę i opowiedz, o co chodzi.",
    ],
    points: [
      "Kilka instytucji lub kilka repozytoriów",
      "Duże migracje danych",
      "Integracje z systemami uczelni",
      "Dla kogo: konsorcja, federacje i uczelnie z ambitnym planem",
    ],
    actions: ["book", "write"],
  },
]

const UNKNOWN = {
  title: "Nikt nie wie. Możesz przyjąć 30–50 tys. zł + VAT wg stawki.",
  lead: "Do planu wystarczy. Szczegóły ustalimy później.",
  body: "Plan zamówień trzeba oddać, zanim ktokolwiek wie, czego naprawdę będzie potrzebował. To normalne. Przyjmij przedział, a potem umów rozmowę: zapytamy, jak pracujecie, i podpowiemy, co ma sens. Sam system masz za 0 zł. W tej kwocie mieszczą się instalacja, wdrożenie, konwersja danych z dotychczasowego systemu i roczna opieka, a w niej na przykład nasza pomoc:",
  points: [
    "Przy ewaluacji: metryki autorów i jednostek, sloty, liczba N, optymalizacja wyboru prac",
    "Przy raportach i zestawieniach dla władz uczelni, wydziałów i kierowników jednostek",
    "Przy PBN: wysyłka prac i oświadczeń, pobieranie danych, porównywanie rozbieżności",
    "Przy imporcie danych z POL-onu, list ministerialnych, Crossrefa i Web of Science (wymaga subskrypcji instytucji) oraz logowaniu uczelnianym",
    "Kopie zapasowe, regularne aktualizacje i szkolenia dla bibliotekarzy",
    "Podłączenie asystenta AI do bibliografii (bliżej 50 tys.)",
  ],
  paste:
    "Instalacja, wdrożenie (z konwersją danych z dotychczasowego systemu) i roczna opieka technologiczna nad systemem BPP: wsparcie ewaluacji, raportowania i wymiany danych z PBN, aktualizacje, kopie zapasowe, szkolenia oraz, opcjonalnie, asystent AI. Szacunkowo 30 000–50 000 zł netto + VAT wg obowiązującej stawki.",
}

const DISCOUNTS = [
  { percent: "5%", condition: "Umowa na co najmniej dwa lata, bez płatności z góry." },
  { percent: "10%", condition: "Płatność za rok z góry." },
  { percent: "15% lub więcej", condition: "Umowa na kilka instytucji naraz." },
]

function ActionButton({ action, primary }: { action: Action; primary: boolean }) {
  const variant = primary ? "default" : "outline"
  if (action === "book")
    return (
      <Button asChild size="lg" variant={variant}>
        <BookingLink>Umów rozmowę</BookingLink>
      </Button>
    )
  const link = {
    download: { href: "/zrodla", text: "Pobierz BPP" },
    demo: { href: "/demo", text: "Zobacz demo" },
    write: { href: "/kontakt", text: "Napisz do nas" },
  }[action]
  return (
    <Button asChild size="lg" variant={variant}>
      <Link href={link.href}>{link.text}</Link>
    </Button>
  )
}

const THUMBNAIL_SIZES = "(max-width: 640px) 100vw, 420px"
const FULL_SIZE = { width: 1240, height: 1754, sizes: "900px" }

/**
 * Invisible copies of the screenshots of every threshold and of their enlargements. They are
 * lazy, so BackgroundImageLoader fetches them one by one and the slider shows them at once.
 */
function HiddenScreenshots() {
  const groups = [...new Set(TIERS.flatMap((tier) => tier.samples ?? []))]
  return (
    <div hidden>
      {groups.map((group) =>
        group.images.map(({ src }) => (
          <div key={src}>
            <Image src={src} alt="" fill sizes={THUMBNAIL_SIZES} />
            {group.popup && <Image src={src} alt="" {...FULL_SIZE} />}
          </div>
        )),
      )}
    </div>
  )
}

function Samples({ samples, eager = false }: { samples: NonNullable<Tier["samples"]>; eager?: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [current, setCurrent] = useState(samples.images[0])
  const external = samples.href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {}

  const openPopup = (image: typeof current) => {
    setCurrent(image)
    dialogRef.current?.showModal()
    dialogRef.current?.scrollTo(0, 0)
  }

  return (
    <div>
      <p className="mb-3 text-sm text-muted-foreground">{samples.caption}</p>
      <div className={`grid gap-4 ${samples.images.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {samples.images.map((image) => {
          const content = (
            <>
              <span className="relative block h-64 overflow-hidden rounded-lg border shadow-sm">
                <Image
                  src={image.src}
                  alt={`Przykład: ${image.label}`}
                  fill
                  sizes={THUMBNAIL_SIZES}
                  loading={eager ? "eager" : "lazy"}
                  className="object-cover object-top transition-transform group-hover:scale-[1.02]"
                />
              </span>
              <span className="mt-2 block text-center text-sm font-medium group-hover:underline">{image.label}</span>
            </>
          )
          return samples.popup ? (
            <button
              key={image.src}
              type="button"
              aria-haspopup="dialog"
              onClick={() => openPopup(image)}
              className="group block cursor-zoom-in"
            >
              {content}
            </button>
          ) : (
            <Link key={image.src} href={samples.href} {...external} className="group block">
              {content}
            </Link>
          )
        })}
      </div>
      <p className="mt-3 text-center">
        <Link href={samples.href} {...external} className="text-sm font-medium text-primary underline">
          {samples.linkText}
        </Link>
      </p>
      {samples.popup && (
        <dialog
          ref={dialogRef}
          aria-label={current.label}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close()
          }}
          className="m-auto max-h-[92vh] w-[min(900px,94vw)] overflow-y-auto rounded-lg bg-white p-0 shadow-2xl backdrop:bg-black/80"
        >
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Zamknij"
            className="sticky top-2 z-10 float-right mr-2 -mb-10 rounded-full bg-white/90 p-2 text-black shadow hover:bg-neutral-200"
          >
            <X className="h-5 w-5" />
          </button>
          <Image
            src={current.src}
            alt={current.label}
            {...FULL_SIZE}
            className="h-auto w-full"
          />
        </dialog>
      )}
    </div>
  )
}

// What "Save as PDF" prints: the chosen estimate alone, dated, with the seller and the disclaimer.
function PrintedEstimate({ budget, isMax, tier, unknown }: { budget: number; isMax: boolean; tier: Tier; unknown: boolean }) {
  const today = new Date().toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" })
  return (
    <div className="hidden p-8 text-sm text-black print:block">
      <p className="text-2xl font-bold">Bibliografia Publikacji Pracowników (BPP): szacunek kosztów</p>
      <p className="mt-2">
        Data wyliczenia: {today}. Sprzedawca: {COMPANY_LINE}, {COMPANY.email}.
      </p>
      <p className="mt-6 text-lg font-semibold">
        {unknown ? "Budżet: do ustalenia, do planu 30 000–50 000 zł netto rocznie" : `Budżet roczny: ${zl(budget)}${isMax ? " lub więcej" : ""} netto`}
      </p>
      <h2 className="mt-4 text-lg font-semibold">{unknown ? UNKNOWN.title : tier.title}</h2>
      <p className="mt-1">{unknown ? UNKNOWN.lead : tier.lead}</p>
      {unknown ? (
        <>
          <p className="mt-3">{UNKNOWN.body}</p>
          <ul className="mt-2 list-disc pl-5">
            {UNKNOWN.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p className="mt-4 font-semibold">Tekst do planu zamówień:</p>
          <p className="mt-1">{UNKNOWN.paste}</p>
        </>
      ) : (
        <ul className="mt-3 list-disc pl-5">
          {tier.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      <p className="mt-6">Oprogramowanie BPP jest bezpłatne (licencja MIT). Kwota dotyczy instalacji, wdrożenia, opieki i pomocy.</p>
      <p className="mt-6 text-xs">
        Kwoty orientacyjne, rocznie, netto + VAT wg obowiązującej stawki (w okresie zwolnienia z VAT brutto = netto).
        Wyliczenie ma charakter informacyjny i nie stanowi oferty w rozumieniu art. 66 § 1 Kodeksu cywilnego. Źródło:
        https://bpp.iplweb.pl/cennik
      </p>
    </div>
  )
}

export default function CennikPage() {
  const [index, setIndex] = useState(START)
  const [unknown, setUnknown] = useState(false)
  const [copyStatus, setCopyStatus] = useState("")

  const budget = STEPS[index]
  const tier = TIERS.find((t) => budget <= t.upTo) ?? TIERS[TIERS.length - 1]
  const isMax = index === STEPS.length - 1

  const choose = (value: number) => {
    setUnknown(false)
    setIndex(STEPS.indexOf(value))
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(UNKNOWN.paste)
      setCopyStatus("Skopiowano.")
    } catch (error) {
      console.error("Clipboard write failed:", error)
      setCopyStatus("Nie udało się skopiować, zaznacz tekst ręcznie.")
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="contents print:hidden">
        <Navigation />
      </div>

      <main className="flex-1 print:hidden">
        <div className="container mx-auto max-w-4xl px-4 py-12">
          <div className="mb-8 text-center">
            <Badge variant="secondary" className="mb-4">
              Cennik
            </Badge>
            <h1 className="mb-4 text-4xl font-bold text-balance">Jaki masz budżet na BPP?</h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Przesuń suwak. Na każdą kwotę mamy odpowiedź.
            </p>
          </div>

          <section aria-label="Budżet roczny" data-event-used="Suwak budżetu: użyty" className="mb-8">
            <p className="mb-4 text-center text-5xl font-bold tabular-nums text-primary">
              {unknown ? "nie wiem" : `${zl(budget)}${isMax ? "+" : ""}`}
              {!unknown && <span className="ml-2 text-base font-normal text-muted-foreground">rocznie</span>}
            </p>
            <input
              type="range"
              min={0}
              max={STEPS.length - 1}
              value={index}
              onChange={(e) => choose(STEPS[Number(e.target.value)])}
              aria-label="Roczny budżet na BPP"
              aria-valuetext={`${zl(budget)}${isMax ? " lub więcej" : ""}`}
              className={`h-10 w-full cursor-pointer accent-primary ${unknown ? "opacity-40" : ""}`}
            />
            <div className="mt-3 grid grid-cols-3 gap-1.5 lg:grid-cols-9">
              {TIERS.map((t) => (
                <Button
                  key={t.label}
                  size="sm"
                  className="w-full px-1 text-xs"
                  variant={!unknown && t === tier ? "default" : "outline"}
                  aria-pressed={!unknown && t === tier}
                  onClick={() => choose(t.shortcut)}
                >
                  {t.label}
                </Button>
              ))}
              <Button
                size="sm"
                className="w-full px-1 text-xs"
                variant={unknown ? "default" : "outline"}
                aria-pressed={unknown}
                onClick={() => setUnknown(true)}
              >
                nie wiem
              </Button>
            </div>
          </section>

          {/* Screen readers hear the short title only, not the whole card after every move. */}
          <p role="status" className="sr-only">
            {unknown ? UNKNOWN.title : tier.title}
          </p>

          <Card className="mb-8 md:min-h-[32rem]">
            <CardHeader>
              <h2 className="text-2xl leading-none font-semibold text-balance sm:text-3xl">
                {unknown ? UNKNOWN.title : tier.title}
              </h2>
              <CardDescription className="text-base text-pretty">{unknown ? UNKNOWN.lead : tier.lead}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {unknown ? (
                <>
                  <p className="text-pretty">{UNKNOWN.body}</p>
                  <ul className="space-y-2">
                    {UNKNOWN.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div>
                    <p className="mb-2 text-sm font-medium">Do wklejenia:</p>
                    <blockquote className="rounded-lg border bg-muted/50 p-4">{UNKNOWN.paste}</blockquote>
                  </div>
                  <p className="text-sm text-muted-foreground text-pretty">
                    Piszesz opis przedmiotu zamówienia albo wniosek o finansowanie? Wzór do wypełnienia i gotowe
                    fragmenty są na stronie{" "}
                    <Link href="/przetargi" className="text-amber-700 underline underline-offset-4 hover:text-amber-800">
                      Przetargi i wnioski
                    </Link>
                    .
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <Button size="lg" data-event="Suwak budżetu: kopia" onClick={copy}>
                      Kopiuj
                    </Button>
                    <ActionButton action="book" primary={false} />
                    <span role="status" className="text-sm text-muted-foreground">
                      {copyStatus}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  {tier.body.map((paragraph) => (
                    <p key={paragraph} className="text-pretty">
                      {paragraph}
                    </p>
                  ))}
                  {tier.includes && (
                    <p className="font-semibold">Wszystko z progu {tier.includes}, a do tego:</p>
                  )}
                  <ul className="space-y-2">
                    {tier.points.filter((point) => !point.startsWith("Dla kogo")).map((point) => (
                      <li key={point} className="flex gap-3">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  {tier.points.filter((point) => point.startsWith("Dla kogo")).map((point) => (
                    <p key={point} className="text-muted-foreground">
                      {point}
                    </p>
                  ))}
                  {tier.note && <p className="text-pretty">{tier.note}</p>}
                  {tier.projects && (
                    <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-amber-900">
                      <p className="mb-3 text-pretty">{tier.projects.lead}</p>
                      <ul className="space-y-2">
                        {tier.projects.items.map((project) => (
                          <li key={project.href}>
                            <Link
                              href={project.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono font-semibold underline"
                            >
                              {project.name}
                            </Link>
                            : {project.text}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {tier.samples && <Samples key={tier.label} samples={tier.samples} eager />}
                  <div className="flex flex-wrap justify-center gap-3">
                    {tier.actions.map((action, i) => (
                      <ActionButton key={action} action={action} primary={i === 0} />
                    ))}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          <div className="-mt-4 mb-10 flex flex-col items-center gap-2 text-center">
            <Button variant="outline" data-event="Suwak budżetu: PDF" onClick={() => window.print()}>
              <FileDown className="mr-2 h-4 w-4" />
              Zapisz szacunek jako PDF
            </Button>
            <p className="max-w-xl text-sm text-muted-foreground text-pretty">
              Do dokumentacji szacowania wartości zamówienia albo budżetu wniosku: wydruk z datą, wybraną kwotą i
              zakresem. W oknie drukowania wybierz „Zapisz jako PDF”.
            </p>
          </div>

          <section id="koszt-calkowity" className="mb-12 scroll-mt-24">
            <h2 className="mb-3 text-center text-3xl font-bold text-balance">Koszt całkowity na 3–5 lat</h2>
            <p className="mx-auto mb-6 max-w-3xl text-center text-muted-foreground text-pretty">
              Do budżetu wniosku albo planu zamówień: wybierz okres i wariant, dopisz koszt serwera i skopiuj gotowy
              tekst.
            </p>
            <Card>
              <CardContent className="pt-6">
                <KosztCalkowity />
              </CardContent>
            </Card>
          </section>

          <section className="mb-12 rounded-lg border bg-muted/50 p-6 text-center sm:p-8">
            <h2 className="mb-3 text-2xl font-bold text-balance sm:text-3xl">Każda uczelnia pracuje inaczej</h2>
            <p className="mx-auto mb-6 max-w-3xl text-pretty">
              Progi to punkt wyjścia. Zapytamy, jak pracujecie, co już macie i co zrobi Wasz dział IT, a potem dopasujemy
              zakres, terminy i sposób rozliczenia. Nie płacicie za to, czego nie potrzebujecie.
            </p>
            <p className="mx-auto mb-6 max-w-3xl text-sm text-muted-foreground text-pretty">
              Nie macie własnego serwera? Na życzenie uruchomimy BPP na naszym serwerze w UE — hosting wyceniamy osobno.
            </p>
            <ActionButton action="book" primary />
          </section>

          <section className="mb-12">
            <h2 className="mb-3 text-center text-3xl font-bold text-balance">Ewaluacja? W każdym progu, także za 0 zł.</h2>
            <p className="mx-auto mb-6 max-w-3xl text-center text-muted-foreground text-pretty">
              BPP liczy punkty i sloty każdego autora w każdej dyscyplinie, pokazuje, kto ma wolne sloty, i dobiera
              prace w ramach limitów każdej dyscypliny. Zestawienia pobierzesz do Excela, a raport dla kierownika
              jednostki w PDF (wersja beta).
            </p>
            <Samples samples={EVALUATION_SAMPLES} />
            <div className="mt-6 flex justify-center">
              <Button asChild size="lg" variant="outline">
                <a href="/pliki/przyklad-metryki-jednostki-dane-fikcyjne.pdf" target="_blank" rel="noopener noreferrer">
                  Pobierz przykładowy raport (PDF)
                </a>
              </Button>
            </div>
          </section>

          <section className="mb-12 rounded-lg border border-amber-200 bg-amber-50 p-6 text-center text-amber-900 sm:p-8">
            <h2 className="mb-2 text-2xl font-bold text-balance sm:text-3xl">Kiedy cena może być niższa</h2>
            <p className="mb-6">Zadzwoń, dobierzemy wariant.</p>
            <dl className="mb-4 grid gap-4 sm:grid-cols-3">
              {DISCOUNTS.map((discount) => (
                <div key={discount.percent} className="rounded-lg border border-amber-200 bg-white p-4">
                  <dt className="text-3xl font-bold text-primary">{discount.percent}</dt>
                  <dd className="mt-1">{discount.condition}</dd>
                </div>
              ))}
            </dl>
            <p className="mb-4 text-sm">Rabat od uzgodnionej wyceny, dla nowych umów. Rabaty nie łączą się.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link href="tel:+48793668733">
                  <Phone className="mr-2 h-4 w-4" />
                  Zadzwoń: +48 793 668 733
                </Link>
              </Button>
              <ActionButton action="book" primary={false} />
            </div>
          </section>

          <p className="text-sm text-muted-foreground">
            Kwoty orientacyjne, rocznie, netto + VAT wg obowiązującej stawki (w okresie zwolnienia z VAT brutto = netto).
            Strona ma charakter informacyjny i nie stanowi oferty w rozumieniu art. 66 § 1 Kodeksu cywilnego.
          </p>
        </div>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
      <PrintedEstimate budget={budget} isMax={isMax} tier={tier} unknown={unknown} />
      <HiddenScreenshots />
      <ExitPopup />
    </div>
  )
}
