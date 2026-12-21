import type { MetadataRoute } from "next"
import { PAGES, SITE_URL } from "@/lib/seo"

// Pages for search engines. No lastModified: a build date on every page told
// crawlers that everything changed on every deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, priority }) => ({ url: `${SITE_URL}${path}`, changeFrequency: "monthly", priority }))
}
