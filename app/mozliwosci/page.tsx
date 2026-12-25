import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Zaproszenie } from "@/components/zaproszenie"
import { FeatureAccordion } from "./feature-accordion"

export const metadata: Metadata = withSeo("/mozliwosci", {
  title: "Możliwości - Bibliografia Publikacji Pracowników",
  description:
    "Przegląd funkcji systemu BPP — katalogowanie i zgłaszanie publikacji, odczyt danych z PDF, integracja z PBN, raporty, punktacja i ewaluacja, sztuczna inteligencja, kreator wyglądu.",
})

export default function FeaturesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <div className="container pb-24">
          <div className="pas">
            <h1>Co umożliwia oprogramowanie BPP</h1>
            <p>
              Kompleksowe rozwiązanie do zarządzania dorobkiem naukowym z zaawansowanymi funkcjami katalogowania,
              raportowania i integracji z zewnętrznymi systemami. Rozwiń kategorię, aby zobaczyć konkretne funkcje.
            </p>
          </div>
          <h2 className="sr-only">Funkcje systemu</h2>
          <FeatureAccordion />
        </div>
        <Zaproszenie>
          Przetestuj wszystkie funkcje systemu w bezpłatnej wersji demonstracyjnej lub skontaktuj się z nami w sprawie
          wdrożenia.
        </Zaproszenie>
      </main>

      <Footer />
    </div>
  )
}
