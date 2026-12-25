import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Home } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container pb-24">
          <div className="pas !pb-16">
          <h1>404</h1>
          <h2 className="mt-3">Strona nie została znaleziona</h2>
          <p className="mb-8">
            Przepraszamy, strona, której szukasz, nie istnieje lub została przeniesiona.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild>
              <Link href="/">
                <Home className="w-4 h-4 mr-2" />
                Strona główna
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/kontakt">
                Kontakt
              </Link>
            </Button>
          </div>
        </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
