import { withSeo } from "@/lib/seo"
import { BookingLink } from "@/components/booking-link"
import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Calendar } from "lucide-react"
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
        <div className="container mx-auto max-w-4xl px-4 py-12">
          <div className="mb-10 text-center">
            <Badge variant="secondary" className="mb-4">
              Możliwości systemu
            </Badge>
            <h1 className="text-4xl font-bold mb-6">Co umożliwia oprogramowanie BPP</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Kompleksowe rozwiązanie do zarządzania dorobkiem naukowym z zaawansowanymi funkcjami katalogowania,
              raportowania i integracji z zewnętrznymi systemami. Rozwiń kategorię, aby zobaczyć konkretne funkcje.
            </p>
          </div>

          <div className="mb-16">
            <FeatureAccordion />
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Chcesz zobaczyć BPP u siebie?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Przetestuj wszystkie funkcje systemu w bezpłatnej wersji demonstracyjnej lub skontaktuj się z nami w
              sprawie wdrożenia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <BookingLink>
                  <Calendar className="mr-2 h-5 w-5" />
                  Umów spotkanie
                </BookingLink>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/demo">Zamów serwis demo</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/kontakt">Skontaktuj się</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
