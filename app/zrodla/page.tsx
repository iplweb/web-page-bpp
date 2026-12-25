import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { InstallationTabs } from "@/components/installation-tabs"

export const metadata: Metadata = withSeo("/zrodla", {
  title: "Pobierz BPP - Bibliografia Publikacji Pracowników",
  description: "Instrukcje instalacji systemu BPP na Windows, Linuksie, macOS i w VirtualBoxie. Open source, licencja MIT.",
})

export default function SourcesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <div className="container pb-24">
          <div className="pas">
            <h1>Zainstaluj system BPP</h1>
            <p>
              Wybierz swój system operacyjny i uruchom BPP w kilku prostych krokach.
            </p>
          </div>

          <Card className="mb-12">
            <CardHeader>
              <CardTitle>Instrukcja instalacji krok po kroku</CardTitle>
              <CardDescription>
                Wybierz swój system operacyjny, aby zobaczyć szczegółową instrukcję
              </CardDescription>
            </CardHeader>
            <CardContent>
              <InstallationTabs />
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="outline" asChild>
              <Link href="/dane-z-pbn">Pobierz dane z PBN</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/deweloperzy">Zasoby dla deweloperów</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/kontakt">Potrzebujesz pomocy?</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
