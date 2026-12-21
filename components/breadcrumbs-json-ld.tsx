"use client"

import { usePathname } from "next/navigation"
import { JsonLd } from "@/components/json-ld"
import { breadcrumbsFor } from "@/lib/seo"

// Okruszki dla wyszukiwarek; renderowane na serwerze razem ze stroną.
export function BreadcrumbsJsonLd() {
  const data = breadcrumbsFor(usePathname())
  return data ? <JsonLd data={data} /> : null
}
