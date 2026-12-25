import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Info, ExternalLink } from "lucide-react"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ROK_STARTU } from "@/lib/staz"

export const metadata: Metadata = withSeo("/wdrozenia", {
  title: "Wdrożenia - Bibliografia Publikacji Pracowników",
  description: "Przykłady wdrożeń systemu BPP w polskich uczelniach i instytutach badawczych — uniwersytety, akademie i instytuty naukowe.",
})

export default function WdrozeniaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <div className="container pb-24">
          {/* Header */}
          <div className="pas">
            <h1>Przykłady wdrożeń</h1>
            <p>
              System Bibliografia Publikacji Pracowników jest z powodzeniem wykorzystywany w polskich instytucjach
              naukowych do zarządzania dorobkiem naukowym.
            </p>
          </div>

          {/* Przykłady wdrożeń */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Uniwersytet Medyczny w Lublinie */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-white p-2">
                    <Image
                      src="/images/logo-umlub-official.webp"
                      alt="Logo Uniwersytet Medyczny w Lublinie"
                      width={60}
                      height={60} className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <CardTitle>Uniwersytet Medyczny w Lublinie</CardTitle>
                    <CardDescription>Uczelnia medyczna</CardDescription>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    Uniwersytet
                  </Badge>
                  <Badge variant="secondary">
                    Sektor medyczny
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Kompleksowe zarządzanie dorobkiem naukowym pracowników uczelni medycznej, integracja z systemami
                  krajowymi i międzynarodowymi.
                </p>
                <div className="space-y-2 text-sm text-muted-foreground mb-4">
                  <div>• Zarządzanie publikacjami naukowymi</div>
                  <div>• Integracja z PBN</div>
                  <div>• Raporty ewaluacyjne</div>
                </div>
                <Button asChild>
                  <a href="https://bpp.umlub.pl" target="_blank" rel="noopener noreferrer">
                    Odwiedź system BPP UMLUB
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Uniwersytet Przyrodniczy w Lublinie */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-white p-2">
                    <Image
                      src="/images/logo-up-official.webp"
                      alt="Logo Uniwersytet Przyrodniczy w Lublinie"
                      width={60}
                      height={60} className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <CardTitle>Uniwersytet Przyrodniczy w Lublinie</CardTitle>
                    <CardDescription>Uniwersytet</CardDescription>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    Uniwersytet
                  </Badge>
                  <Badge variant="secondary">
                    Nauki przyrodnicze
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Zarządzanie dorobkiem naukowym w obszarze nauk przyrodniczych i rolniczych, wsparcie procesów
                  ewaluacyjnych.
                </p>
                <div className="space-y-2 text-sm text-muted-foreground mb-4">
                  <div>• Katalogowanie publikacji</div>
                  <div>• Współpraca z PBN</div>
                  <div>• Analiza dorobku naukowego</div>
                </div>
                <Button asChild>
                  <a href="https://publikacje.up.lublin.pl/" target="_blank" rel="noopener noreferrer">
                    Odwiedź system publikacji UP
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Akademia Pożarnicza */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-white p-2">
                    <Image
                      src="/images/logo-apoz-official.webp"
                      alt="Logo Akademia Pożarnicza"
                      width={60}
                      height={60} className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <CardTitle>Akademia Pożarnicza</CardTitle>
                    <CardDescription>Uczelnia służb państwowych</CardDescription>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    Akademia
                  </Badge>
                  <Badge variant="secondary">
                    Bezpieczeństwo pożarowe
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Jedyna w Polsce uczelnia kształcąca kadry oficerskie dla Państwowej Straży Pożarnej oraz specjalistów
                  cywilnych w zakresie bezpieczeństwa pożarowego i ochrony ludności.
                </p>
                <div className="space-y-2 text-sm text-muted-foreground mb-4">
                  <div>• Zarządzanie publikacjami naukowymi</div>
                  <div>• Integracja z PBN</div>
                  <div>• Raporty ewaluacyjne</div>
                </div>
                <Button asChild>
                  <a href="https://bpp.apoz.edu.pl" target="_blank" rel="noopener noreferrer">
                    Odwiedź system BPP APoż
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Państwowy Instytut Weterynaryjny - PIB */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-white p-2">
                    <Image
                      src="/images/logo-piwet-official.webp"
                      alt="Logo Państwowy Instytut Weterynaryjny - PIB"
                      width={60}
                      height={60} className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <CardTitle>PIWet-PIB w Puławach</CardTitle>
                    <CardDescription>Instytut badawczy</CardDescription>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    Instytut badawczy
                  </Badge>
                  <Badge variant="secondary">
                    Weterynaria
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Państwowy Instytut Weterynaryjny — Państwowy Instytut Badawczy w Puławach. Instytut
                  naukowo-badawczy działający od 1945 roku, posiadający status PIB od 2003 roku.
                </p>
                <div className="space-y-2 text-sm text-muted-foreground mb-4">
                  <div>• Katalogowanie publikacji</div>
                  <div>• Współpraca z PBN</div>
                  <div>• Analiza dorobku naukowego</div>
                </div>
                <Button asChild>
                  <a href="http://bpp.piwet.pulawy.pl/" target="_blank" rel="noopener noreferrer">
                    Odwiedź system BPP PIWet
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Informacja o wdrożeniach */}
          <div className="mb-12">
            <Card className="border-t-0 bg-secondary px-6">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Info className="h-6 w-6 text-amber-600" />
                  <CardTitle>Informacja o wdrożeniach</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p>
                  Część naszych Klientów korzysta z oprogramowania za VPN lub w sieciach wewnętrznych, co uniemożliwia
                  publiczne prezentowanie pełnej listy wszystkich wdrożeń.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Statystyki */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="border-t-[9px] border-[var(--pomarancz)] pt-4">
              <div className="mb-2 text-5xl font-[760] leading-none">7+</div>
              <div className="text-sm text-muted-foreground">Aktywnych wdrożeń</div>
            </div>
            <div className="border-t-[9px] border-[var(--pomarancz)] pt-4">
              <div className="mb-2 text-5xl font-[760] leading-none">4+</div>
              <div className="text-sm text-muted-foreground">Rodzaje instytucji</div>
            </div>
            <div className="border-t-[9px] border-[var(--pomarancz)] pt-4">
              <div className="mb-2 text-5xl font-[760] leading-none">{ROK_STARTU}</div>
              <div className="text-sm text-muted-foreground">Rozwijany od roku</div>
            </div>
            <div className="border-t-[9px] border-[var(--pomarancz)] pt-4">
              <div className="mb-2 text-5xl font-[760] leading-none">MIT</div>
              <div className="text-sm text-muted-foreground">Licencja open source, bez opłat licencyjnych</div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
