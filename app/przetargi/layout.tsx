import type { Metadata } from "next"
import { withSeo } from "@/lib/seo"

export const metadata: Metadata = withSeo("/przetargi", {
  title: "BPP w przetargu i we wniosku - Bibliografia Publikacji Pracowników",
  description:
    "Wzór opisu przedmiotu zamówienia na system do ewidencji publikacji pracowników do wypełnienia i skopiowania, zapisy, na które uważać w kryteriach, oraz gotowe fragmenty do wniosków o finansowanie.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
