import type { Metadata } from "next"

export const SITE_URL = "https://bpp.iplweb.pl"
const OG_IMAGE = { url: "/images/logo-bpp-large.webp", alt: "Bibliografia Publikacji Pracowników" }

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
      siteName: "Bibliografia Publikacji Pracowników",
      url: path,
      title,
      description,
      images: [OG_IMAGE],
      ...metadata.openGraph,
    },
    twitter: { card: "summary", title, description, ...metadata.twitter },
  }
}
