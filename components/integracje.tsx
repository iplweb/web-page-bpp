import type { ReactNode } from "react"
import {
  BookMarked,
  Braces,
  FileSpreadsheet,
  FileText,
  FolderTree,
  GraduationCap,
  Library,
  Link2,
  LogIn,
  Quote,
  Rss,
  Share2,
  Table2,
  Tags,
  Archive,
} from "lucide-react"

// Znaki ORCID, PubMed, Google Scholar, OpenID i MCP pochodzą z Simple Icons (CC0).
const znak = (d: string) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d={d} />
  </svg>
)

const INTEGRACJE: { nazwa: string; opis: string; znak: ReactNode }[] = [
  { nazwa: "PBN", opis: "Polska Bibliografia Naukowa", znak: <BookMarked /> },
  { nazwa: "POL-on", opis: "System Informacji o Nauce", znak: <GraduationCap /> },
  { nazwa: "Primo", opis: "system discovery Ex Libris", znak: <Library /> },
  { nazwa: "REST API", opis: "API JSON: wyszukiwanie, odczyt i — po włączeniu — redagowanie", znak: <Braces /> },
  { nazwa: "BibTeX", opis: "wymiana danych w formacie BibTeX", znak: <Quote /> },
  { nazwa: "DSpace", opis: "repozytoria instytucjonalne", znak: <Archive /> },
  { nazwa: "OAI-PMH", opis: "udostępnianie metadanych agregatorom", znak: <Rss /> },
  { nazwa: "Dublin Core", opis: "standard metadanych", znak: <Tags /> },
  { nazwa: "ORCID", opis: "identyfikatory naukowców", znak: znak("M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z") },
  { nazwa: "Crossref", opis: "metadane publikacji i DOI", znak: <Link2 /> },
  { nazwa: "PubMed", opis: "import rekordów i identyfikatorów PMID", znak: znak("M8.23 7.982l.006-1.005C7.846 1.417 5.096 0 5.096 0l.048 2.291C3.73 1.056 2.6 1.444 2.6 1.444l.118 15.307s4.218-1.796 5.428 5.505C10.238 13.535 21.401 24 21.401 24V9S10.52-.18 8.231 7.982zm9.79 9.941l-1.046-5.232-1.904 4.507h-.96l-1.72-4.301-1.046 5.04H9.321l2.093-9.39h.802l2.491 5.543 2.508-5.557h.869l2.075 9.39h-2.138z") },
  { nazwa: "Google Scholar", opis: "metadane cytowań i indeksacja prac", znak: znak("M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z") },
  { nazwa: "Serwer MCP", opis: "dostęp dla asystentów AI", znak: znak("M13.85 0a4.16 4.16 0 0 0-2.95 1.217L1.456 10.66a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l9.442-9.442a2.49 2.49 0 0 1 3.541 0 2.49 2.49 0 0 1 0 3.541L8.59 12.97l-.1.1a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l.1-.098 7.03-7.034a2.49 2.49 0 0 1 3.542 0l.049.05a2.49 2.49 0 0 1 0 3.54l-8.54 8.54a1.96 1.96 0 0 0 0 2.755l1.753 1.753a.835.835 0 0 0 1.18 0 .835.835 0 0 0 0-1.18l-1.753-1.753a.266.266 0 0 1 0-.394l8.54-8.54a4.185 4.185 0 0 0 0-5.9l-.05-.05a4.16 4.16 0 0 0-2.95-1.218c-.2 0-.401.02-.6.048a4.17 4.17 0 0 0-1.17-3.552A4.16 4.16 0 0 0 13.85 0m0 3.333a.84.84 0 0 0-.59.245L6.275 10.56a4.186 4.186 0 0 0 0 5.902 4.186 4.186 0 0 0 5.902 0L19.16 9.48a.835.835 0 0 0 0-1.18.835.835 0 0 0-1.18 0l-6.985 6.984a2.49 2.49 0 0 1-3.54 0 2.49 2.49 0 0 1 0-3.54l6.983-6.985a.835.835 0 0 0 0-1.18.84.84 0 0 0-.59-.245") },
  { nazwa: "Logowanie SSO", opis: "OpenID Connect, Microsoft 365, LDAP", znak: <LogIn /> },
  { nazwa: "XLSX / PDF", opis: "eksport raportów i zestawień", znak: <FileSpreadsheet /> },
  { nazwa: "CERIF", opis: "eksport w standardzie euroCRIS", znak: <Share2 /> },
  { nazwa: "LDAP", opis: "katalog kont uczelni", znak: <FolderTree /> },
  { nazwa: "OpenID Connect", opis: "logowanie przez dostawcę tożsamości", znak: znak("M14.54.889l-3.63 1.773v18.17c-4.15-.52-7.27-2.78-7.27-5.5 0-2.58 2.8-4.75 6.63-5.41v-2.31C4.42 8.322 0 11.502 0 15.332c0 3.96 4.74 7.24 10.91 7.78l3.63-1.71V.888m.64 6.724v2.31c1.43.25 2.71.7 3.76 1.31l-1.97 1.11 7.03 1.53-.5-5.21-1.87 1.06c-1.74-1.06-3.96-1.81-6.45-2.11z") },
  { nazwa: "Odczyt PDF", opis: "dane publikacji z pliku", znak: <FileText /> },
  { nazwa: "CSV", opis: "import i eksport tabel", znak: <Table2 /> },
]

export function Integracje() {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-4 lg:grid-cols-5">
      {INTEGRACJE.map((i) => (
        <li key={i.nazwa}>
          <span className="znak">{i.znak}</span>
          <h3 className="mt-3">{i.nazwa}</h3>
          <p className="text-sm">{i.opis}</p>
        </li>
      ))}
    </ul>
  )
}
