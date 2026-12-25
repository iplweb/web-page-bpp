import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { BookOpen, Box, Code2, ExternalLink, FileText, Github, Package, Rocket } from "lucide-react"

export const metadata: Metadata = withSeo("/deweloperzy", {
  title: "Zasoby dla deweloperów - Bibliografia Publikacji Pracowników",
  description: "Kod źródłowy BPP na GitHubie, repozytoria wdrożeniowe (Docker, Windows, maszyna wirtualna), biblioteki do API PBN i dokumentacja. Licencja MIT.",
})

export default function DevelopersPage() {
  const resources = [
    {
      title: "Kod źródłowy na GitHub",
      description: "Pełny kod źródłowy systemu BPP dostępny na licencji MIT",
      icon: Github,
      url: "https://github.com/iplweb/bpp",
      type: "Repozytorium",
    },
    {
      title: "Repozytorium wdrożeniowe",
      description: "Orkiestracja Docker Compose z monitoringiem, backupami i automatyczną konfiguracją",
      icon: Rocket,
      url: "https://github.com/iplweb/bpp-deploy",
      type: "Wdrożenie",
    },
    {
      title: "Dokumentacja wdrożenia",
      description: "Pełna dokumentacja bpp-deploy: konfiguracja, monitoring, backupy, architektura i rozwiązywanie problemów",
      icon: FileText,
      url: "https://iplweb.github.io/bpp-deploy/",
      type: "Wdrożenie",
    },
    {
      title: "Dokumentacja techniczna",
      description: "Kompletna dokumentacja instalacji, konfiguracji i użytkowania",
      icon: BookOpen,
      url: "https://iplweb.github.io/bpp/",
      type: "Dokumentacja",
    },
    {
      title: "bpp-wsl — BPP dla Windows",
      description: "Instalator BPP dla Windows (WSL): kod instalatora i dystrybucji",
      icon: Package,
      url: "https://github.com/iplweb/bpp-wsl",
      type: "Repozytorium",
    },
    {
      title: "bpp-vm — maszyna wirtualna",
      description: "Budowa obrazu maszyny wirtualnej BPP dla VirtualBoxa i VMware",
      icon: Box,
      url: "https://github.com/iplweb/bpp-vm",
      type: "Repozytorium",
    },
    {
      title: "pbn-client",
      description: "Klient API Polskiej Bibliografii Naukowej w Pythonie, niezależny od frameworka",
      icon: Code2,
      url: "https://github.com/iplweb/pbn-client",
      type: "Biblioteka",
    },
    {
      title: "django-pbn-client",
      description: "Zapisywanie danych pobranych z PBN w aplikacjach Django",
      icon: Code2,
      url: "https://github.com/iplweb/django-pbn-client",
      type: "Biblioteka",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <div className="container pb-24">
          <div className="pas">
            <h1>Zasoby dla deweloperów</h1>
            <p>
              Kod źródłowy, repozytoria wdrożeniowe, biblioteki i dokumentacja techniczna BPP.
            </p>
          </div>

          <div className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resources.map((resource, index) => (
                <Card key={index} className="h-full">
                  <CardHeader>
                    <Badge variant="outline" className="w-fit mb-2">
                      {resource.type}
                    </Badge>
                    <CardTitle className="text-xl">{resource.title}</CardTitle>
                    <CardDescription>{resource.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild>
                      <Link href={resource.url} target="_blank" rel="noopener noreferrer">
                        Przejdź <ExternalLink className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="pasmo">
            <h2 className="mb-4">Licencja MIT</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl">
              System BPP jest dostępny na otwartej licencji MIT, co oznacza pełną swobodę użytkowania, modyfikacji i
              dystrybucji oprogramowania bez dodatkowych opłat.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild>
                <Link href="https://github.com/iplweb/bpp" target="_blank">
                  Zobacz kod źródłowy
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/kontakt">Potrzebujesz pomocy?</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
