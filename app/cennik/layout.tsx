import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Cennik - Bibliografia Publikacji Pracowników",
  description: "Jaki masz budżet na BPP? Przesuń suwak i zobacz, co dostaniesz — od 0 zł w górę.",
}

export default function CennikLayout({ children }: { children: React.ReactNode }) {
  return children
}
