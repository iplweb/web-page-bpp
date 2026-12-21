import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"

export const metadata: Metadata = withSeo("/cennik", {
  title: "Cennik - Bibliografia Publikacji Pracowników",
  description: "Jaki masz budżet na BPP? Przesuń suwak i zobacz, co dostaniesz — od bezpłatnej instalacji open source za 0 zł po wdrożenie z migracją danych i opieką.",
})

export default function CennikLayout({ children }: { children: React.ReactNode }) {
  return children
}
