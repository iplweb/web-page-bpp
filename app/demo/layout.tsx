import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"

export const metadata: Metadata = withSeo("/demo", {
  title: "Demo - Bibliografia Publikacji Pracowników",
  description: "Zamów prezentację systemu BPP — wypełnij formularz i umów bezpłatną rozmowę o wdrożeniu.",
})

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children
}
