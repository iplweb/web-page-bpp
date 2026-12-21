import type { Metadata } from "next"
import { ChevronDown } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { faqs } from "@/lib/faq"
import { isValidElement, type ReactNode } from "react"
import { JsonLd } from "@/components/json-ld"
import { withSeo } from "@/lib/seo"

export const metadata: Metadata = withSeo("/pytania", {
  title: "Często zadawane pytania - Bibliografia Publikacji Pracowników",
  description:
    "Odpowiedzi na najczęstsze pytania o BPP: koszty, wdrożenie, logowanie instytucjonalne, import danych, ewaluacja, sztuczna inteligencja i utrzymanie systemu.",
})

// Sam tekst odpowiedzi (bez linków i pogrubień) do danych strukturalnych.
function plainText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return ""
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(plainText).join("")
  if (isValidElement<{ children?: ReactNode }>(node)) return plainText(node.props.children)
  return ""
}

const FAQ_DATA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: plainText(faq.answer).replace(/\s+/g, " ").trim() },
  })),
}

export default function PytaniaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd data={FAQ_DATA} />
      <Navigation />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="mb-10 text-center">
            <Badge variant="secondary" className="mb-4">
              Wdrożenie
            </Badge>
            <h1 className="text-4xl font-bold mb-4 text-balance">Często zadawane pytania</h1>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-lg border bg-card px-5 py-4 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {faq.question}
                  <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
