import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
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
        <div className="container mx-auto px-4 py-12">
          <div className="mb-12 text-center">
            <Badge variant="secondary" className="mb-4">
              Pobierz
            </Badge>
            <h1 className="text-4xl font-bold mb-6">Zainstaluj system BPP</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Wybierz swój system operacyjny i uruchom BPP w kilku prostych krokach.
            </p>
          </div>

          <Card className="mb-12 animate-fade-in">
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

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
