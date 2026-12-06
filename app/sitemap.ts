import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo"

// Pages for search engines. No lastModified: a build date on every page told
// crawlers that everything changed on every deploy.
const PAGES: [path: string, priority: number][] = [
  ["", 1],
  ["/o-systemie", 0.8],
  ["/wymagania", 0.7],
  ["/mozliwosci", 0.8],
  ["/metryki-ewaluacyjne", 0.9],
  ["/kreator-wygladu", 0.8],
  ["/odczyt-pdf", 0.8],
  ["/bpp-cris", 0.9],
  ["/bpp-ai", 0.9],
  ["/wdrozenia", 0.7],
  ["/zrodla", 0.7],
  ["/dane-z-pbn", 0.7],
  ["/deweloperzy", 0.6],
  ["/demo", 0.9],
  ["/cennik", 0.9],
  ["/przetargi", 0.8],
  ["/harmonogram", 0.7],
  ["/migracja", 0.7],
  ["/bezpieczenstwo", 0.7],
  ["/pierwszy-miesiac", 0.6],
  ["/kwestionariusz", 0.6],
  ["/pytania", 0.7],
  ["/kontakt", 0.6],
  ["/wsparcie", 0.6],
  ["/prywatnosc", 0.3],
]

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(([path, priority]) => ({ url: `${SITE_URL}${path}`, changeFrequency: "monthly", priority }))
}
