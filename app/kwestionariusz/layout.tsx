import type { Metadata } from "next"
import { withSeo } from "@/lib/seo"

export const metadata: Metadata = withSeo("/kwestionariusz", {
  title: "Kwestionariusz wdrożeniowy - Bibliografia Publikacji Pracowników",
  description:
    "Kilka pytań przed wyceną wdrożenia BPP: obecny system, liczba rekordów, PBN, serwer, termin i tryb zakupu. Odpowiedzi wysyłasz e-mailem ze swojej poczty.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
