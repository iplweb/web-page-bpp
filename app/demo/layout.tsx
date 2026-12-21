import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"

export const metadata: Metadata = withSeo("/demo", {
  title: "Demo - Bibliografia Publikacji Pracowników",
  description: "Zamów serwis demonstracyjny BPP dla swojej uczelni lub instytutu: wypełnij formularz i umów bezpłatną rozmowę o wdrożeniu, migracji danych i kosztach.",
})

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children
}
