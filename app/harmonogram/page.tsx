import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { TimelineSection } from "@/components/timeline-section"
import { MigracjaSection } from "@/components/migracja-section"
import { withSeo } from "@/lib/seo"

export const metadata: Metadata = withSeo("/harmonogram", {
  title: "Harmonogram wdrożenia - Bibliografia Publikacji Pracowników",
  description:
    "Jak przebiega wdrożenie BPP krok po kroku: rozmowa, umowa, serwer, instalacja, przeniesienie danych z PBN, DSpace i innych systemów bibliograficznych, szkolenia i uruchomienie. Co robimy my, a co przygotowuje instytucja.",
})

export default function HarmonogramPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <TimelineSection heading="h1" />
          <MigracjaSection />
        </div>
      </main>
      <Footer />
    </div>
  )
}
