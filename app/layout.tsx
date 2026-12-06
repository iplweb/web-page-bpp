import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/react"
import Script from "next/script"
import { BackgroundImageLoader } from "@/components/background-image-loader"
import "./globals.css"
import { COMPANY } from "@/lib/company"
import { SITE_URL } from "@/lib/seo"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Bibliografia Publikacji Pracowników - System zarządzania publikacjami naukowymi",
  description:
    "Profesjonalny system bibliograficzny klasy CRIS do katalogowania publikacji pracowników jednostek naukowych. Oprogramowanie open source na licencji MIT.",
  authors: [{ name: COMPANY.name }],
  publisher: COMPANY.name,
}

// What search engines read about the product and the company behind it.
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Bibliografia Publikacji Pracowników (BPP)",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Linux",
      license: "https://opensource.org/licenses/MIT",
      url: SITE_URL,
      inLanguage: "pl",
      description:
        "System do katalogowania publikacji pracowników uczelni i instytutów: integracja z PBN, ewaluacja i sloty, raporty, repozytorium.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "PLN", description: "Oprogramowanie bezpłatne (MIT); płatne wdrożenie i opieka." },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY.name,
      url: "https://www.iplweb.pl",
      email: COMPANY.email,
      vatID: `PL${COMPANY.nip}`,
      address: { "@type": "PostalAddress", streetAddress: "Dominów 115M-2", postalCode: "20-388", addressCountry: "PL" },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <Script
          defer
          data-domain="bpp.iplweb.pl"
          src="https://plausible.io/js/script.hash.outbound-links.js"
          strategy="afterInteractive"
        />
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
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        {children}
        <BackgroundImageLoader />
        <Analytics />
      </body>
    </html>
  )
}
