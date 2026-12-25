import type React from "react"
import type { Metadata } from "next"
import { Archivo } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/react"
import { SiteEvents } from "@/components/site-events"
import Script from "next/script"
import { BackgroundImageLoader } from "@/components/background-image-loader"
import "./globals.css"
import { COMPANY } from "@/lib/company"
import { SITE_NAME, SITE_URL } from "@/lib/seo"
import { JsonLd } from "@/components/json-ld"
import { BreadcrumbsJsonLd } from "@/components/breadcrumbs-json-ld"

const archivo = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-archivo" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Bibliografia Publikacji Pracowników - System zarządzania publikacjami naukowymi",
  description:
    "Profesjonalny system bibliograficzny klasy CRIS do katalogowania publikacji pracowników jednostek naukowych. Oprogramowanie open source na licencji MIT.",
  authors: [{ name: COMPANY.name }],
  publisher: COMPANY.name,
}

// What search engines read about the product and the company behind it.
const ORGANIZATION_ID = `${SITE_URL}/#organization`
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: "BPP",
      url: SITE_URL,
      inLanguage: "pl",
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "Bibliografia Publikacji Pracowników (BPP)",
      alternateName: "BPP",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "System informacji o nauce (CRIS), bibliografia publikacji",
      operatingSystem: "Linux, Windows, macOS",
      license: "https://opensource.org/licenses/MIT",
      isAccessibleForFree: true,
      url: SITE_URL,
      downloadUrl: `${SITE_URL}/zrodla`,
      softwareHelp: { "@type": "CreativeWork", url: "https://iplweb.github.io/bpp/" },
      sameAs: ["https://github.com/iplweb/bpp"],
      image: `${SITE_URL}/images/og-bpp.png`,
      inLanguage: "pl",
      description:
        "System do katalogowania publikacji pracowników uczelni i instytutów: integracja z PBN, ewaluacja i sloty, raporty, repozytorium.",
      featureList: [
        "Integracja z Polską Bibliografią Naukową (PBN)",
        "Ewaluacja działalności naukowej, punkty i sloty",
        "Raporty dla jednostek, wydziałów i autorów",
        "Import z PBN, Crossref, Web of Science, DSpace, BibTeX i plików PDF",
        "Publiczny katalog z wyszukiwaniem pełnotekstowym",
        "Wyszukiwanie własnymi słowami z pomocą AI",
        "Serwer MCP dla asystentów sztucznej inteligencji",
      ],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "PLN",
        description: "Oprogramowanie bezpłatne (MIT); płatne wdrożenie i opieka.",
      },
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: COMPANY.name,
      alternateName: "IPLWeb",
      url: "https://www.iplweb.pl",
      logo: `${SITE_URL}/images/logo-iplweb.webp`,
      email: COMPANY.email,
      vatID: `PL${COMPANY.nip}`,
      sameAs: ["https://github.com/iplweb"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Dominów 115M-2",
        addressLocality: "Dominów",
        postalCode: "20-388",
        addressRegion: "lubelskie",
        addressCountry: "PL",
      },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl">
      <head>
        <JsonLd data={STRUCTURED_DATA} />
        <Script
          id="freshworks-settings"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.fwSettings={
                'widget_id':205000000434
              };
              !function(){if("function"!=typeof window.FreshworksWidget){var n=function(){n.q.push(arguments)};n.q=[],window.FreshworksWidget=n}}()
            `,
          }}
        />
        <Script
          type="text/javascript"
          src="https://euc-widget.freshworks.com/widgets/205000000434.js"
          strategy="afterInteractive"
          async
          defer
        />
      </head>
      <body className={`font-sans ${archivo.variable} ${GeistMono.variable} antialiased`}>
        <BreadcrumbsJsonLd />
        {children}
        <BackgroundImageLoader />
        <Analytics />
        <SiteEvents />
      </body>
    </html>
  )
}
