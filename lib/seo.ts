import type { Metadata } from "next"

export const SITE_URL = "https://bpp.iplweb.pl"
export const SITE_NAME = "Bibliografia Publikacji Pracowników"
const OG_IMAGE = {
  url: "/images/og-bpp.png",
  width: 1200,
  height: 630,
  alt: "Bibliografia Publikacji Pracowników — system bibliograficzny klasy CRIS dla uczelni",
}

// Strony serwisu: adres, nazwa w okruszkach (BreadcrumbList) i priorytet w sitemapie.
export const PAGES: { path: string; name: string; priority: number }[] = [
  { path: "", name: "Strona główna", priority: 1 },
  { path: "/o-systemie", name: "O systemie", priority: 0.8 },
  { path: "/wymagania", name: "Wymagania systemowe", priority: 0.7 },
  { path: "/mozliwosci", name: "Możliwości", priority: 0.8 },
  { path: "/metryki-ewaluacyjne", name: "Metryki ewaluacyjne", priority: 0.9 },
  { path: "/kreator-wygladu", name: "Kreator wyglądu", priority: 0.8 },
  { path: "/odczyt-pdf", name: "Import z pliku PDF", priority: 0.8 },
  { path: "/bpp-cris", name: "BPP-CRIS", priority: 0.9 },
  { path: "/wyszukiwanie-ai", name: "Wyszukiwanie AI", priority: 0.9 },
  { path: "/rozmowa-z-baza", name: "Rozmowa z bazą (AI)", priority: 0.9 },
  { path: "/bpp-ai", name: "Asystent AI (serwer MCP)", priority: 0.9 },
  { path: "/wdrozenia", name: "Wdrożenia", priority: 0.7 },
  { path: "/zrodla", name: "Pobierz BPP", priority: 0.7 },
  { path: "/dane-z-pbn", name: "Dane z PBN i POL-on", priority: 0.7 },
  { path: "/deweloperzy", name: "Zasoby dla deweloperów", priority: 0.6 },
  { path: "/demo", name: "Serwis demo", priority: 0.9 },
  { path: "/cennik", name: "Cennik", priority: 0.9 },
  { path: "/przetargi", name: "Przetargi i wnioski", priority: 0.8 },
  { path: "/harmonogram", name: "Harmonogram wdrożenia", priority: 0.7 },
  { path: "/bezpieczenstwo", name: "Bezpieczeństwo i RODO", priority: 0.7 },
  { path: "/kwestionariusz", name: "Kwestionariusz", priority: 0.6 },
  { path: "/pytania", name: "Często zadawane pytania", priority: 0.7 },
  { path: "/kontakt", name: "Kontakt", priority: 0.6 },
  { path: "/wsparcie", name: "Wsparcie techniczne", priority: 0.6 },
  { path: "/prywatnosc", name: "Polityka prywatności", priority: 0.3 },
]

// Okruszki dla wyszukiwarek: Strona główna › bieżąca strona. Dla strony
// głównej i adresów spoza listy (np. 404) nic.
export function breadcrumbsFor(pathname: string) {
  const page = PAGES.find((p) => p.path !== "" && p.path === pathname)
  if (!page) return null
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
      { "@type": "ListItem", position: 2, name: page.name, item: `${SITE_URL}${page.path}` },
    ],
  }
}

// Page metadata with its canonical address, Open Graph and Twitter card, so a
// shared link shows the page's own title and description.
export function withSeo(path: string, metadata: Metadata): Metadata {
  const title = typeof metadata.title === "string" ? metadata.title : undefined
  const description = metadata.description ?? undefined
  return {
    ...metadata,
    alternates: { canonical: path, ...metadata.alternates },
    openGraph: {
      type: "website",
      locale: "pl_PL",
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      images: [OG_IMAGE],
      ...metadata.openGraph,
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE], ...metadata.twitter },
  }
}
