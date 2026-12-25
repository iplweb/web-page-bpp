import type { Metadata } from "next"
import { ChevronDown } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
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
  if (isValidElement(node) && node.type === "br") return "\n"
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
        <div className="container pb-24">
          <div className="pas">
            <h1>Często zadawane pytania</h1>
            <p>
              Przy każdej odpowiedzi są odnośniki do dokumentacji. Więcej odpowiedzi jest w otwartej{" "}
              <a href="https://support.iplweb.pl/support/solutions" target="_blank" rel="noopener noreferrer">
                bazie wiedzy
              </a>
              .
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question} className="group border bg-card px-5 py-4 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {faq.question}
                  <ChevronDown className="h-5 w-5 shrink-0 text-primary group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-muted-foreground">{faq.answer}</p>
                <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  <span className="font-semibold">Więcej w dokumentacji:</span>
                  {faq.docs.map(([nazwa, href]) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="odsylacz">
                      {nazwa}
                    </a>
                  ))}
                </p>
              </details>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
