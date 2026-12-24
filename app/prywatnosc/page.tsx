import { withSeo } from "@/lib/seo"
import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { COMPANY, COMPANY_LINE } from "@/lib/company"

export const metadata: Metadata = withSeo("/prywatnosc", {
  title: "Polityka prywatności - Bibliografia Publikacji Pracowników",
  description: "Jakie dane zbiera strona bpp.iplweb.pl, po co i jak długo je przechowujemy, komu je przekazujemy i jakie prawa przysługują Ci na mocy RODO.",
})

// Keep in step with what the site really loads (app/layout.tsx, components/booking-link.tsx).
const SECTIONS: { title: string; paragraphs: string[] }[] = [
  {
    title: "Administrator",
    paragraphs: [
      `Administratorem danych osobowych zbieranych przez stronę bpp.iplweb.pl jest ${COMPANY_LINE}, e-mail ${COMPANY.email}. We wszystkich sprawach dotyczących danych prosimy pisać na ten adres.`,
    ],
  },
  {
    title: "Ciasteczka",
    paragraphs: [
      "Strona nie zapisuje ciasteczek (cookies) i nie śledzi odwiedzających między stronami internetowymi. Dlatego nie wyświetlamy okna zgody na ciasteczka.",
    ],
  },
  {
    title: "Statystyki odwiedzin",
    paragraphs: [
      "Liczymy odwiedziny narzędziem Vercel Web Analytics (Vercel Inc., USA). Działa bez ciasteczek i pokazuje nam tylko zbiorcze dane: które strony są czytane, skąd przychodzą odwiedzający, z jakiego kraju i urządzenia. Liczymy też użycie przycisków i narzędzi, np. „Umów rozmowę” albo kalkulatora: sam fakt użycia i stronę, bez wpisanych treści i wybranych odpowiedzi. Nie łączymy tych danych z osobami.",
      "Podstawą jest nasz prawnie uzasadniony interes, czyli wiedza, które treści są przydatne (art. 6 ust. 1 lit. f RODO).",
    ],
  },
  {
    title: "Hosting",
    paragraphs: [
      "Strona działa na serwerach Vercel Inc. (USA). Przy każdym wejściu serwer otrzymuje techniczne dane połączenia, m.in. adres IP i rodzaj przeglądarki, i krótko przechowuje je w dziennikach, aby dostarczyć stronę i chronić ją przed nadużyciami (art. 6 ust. 1 lit. f RODO). Vercel przetwarza te dane w naszym imieniu. Przekazanie poza EOG odbywa się na podstawie zabezpieczeń przewidzianych w RODO (standardowe klauzule umowne).",
    ],
  },
  {
    title: "Widżet pomocy",
    paragraphs: [
      "Na każdej stronie działa widżet pomocy Freshdesk dostarczany przez Freshworks (serwery w UE). Przy wczytaniu strony przeglądarka pobiera go z serwerów Freshworks, które otrzymują przy tym adres IP. Jeśli wyślesz zgłoszenie przez widżet, podane dane (imię, e-mail, treść) trafiają do naszego systemu zgłoszeń Freshdesk, który Freshworks prowadzi w naszym imieniu. Wykorzystujemy je, aby odpowiedzieć na zgłoszenie (art. 6 ust. 1 lit. b i f RODO).",
    ],
  },
  {
    title: "Umawianie spotkań",
    paragraphs: [
      "Przycisk „Umów spotkanie” otwiera stronę rezerwacji Google Kalendarza. Dopiero po kliknięciu przeglądarka łączy się z Google. Dane wpisane w formularzu rezerwacji (imię, adres e-mail) trafiają do nas przez Google, a Google przetwarza je także na własnych zasadach opisanych w polityce prywatności Google. Dane z rezerwacji wykorzystujemy, aby przeprowadzić rozmowę (art. 6 ust. 1 lit. b RODO).",
    ],
  },
  {
    title: "Poczta i formularze",
    paragraphs: [
      "Formularze na stronie niczego nie wysyłają same: przygotowują wiadomość, którą wysyłasz ze swojego programu pocztowego. Wiadomości do nas trafiają do skrzynki obsługiwanej przez Google (Google Workspace). Wykorzystujemy je, aby odpowiedzieć, przygotować demo lub ofertę (art. 6 ust. 1 lit. b RODO) oraz utrzymywać kontakt z instytucją (art. 6 ust. 1 lit. f RODO).",
      "Jeśli nie zawrzemy umowy, usuwamy korespondencję po 12 miesiącach. Gdy umowa dojdzie do skutku, przechowujemy ją przez czas umowy i okres wymagany przepisami, np. podatkowymi.",
    ],
  },
  {
    title: "Dane zapisane w przeglądarce",
    paragraphs: [
      "Niektóre strony zapisują w pamięci Twojej przeglądarki (localStorage lub sessionStorage) to, co wpiszesz do formularza, żeby nie zginęło po odświeżeniu, oraz czy widziałeś okno z propozycją rozmowy w cenniku. Te dane nie są wysyłane do nas ani nikomu innemu. Możesz je usunąć w ustawieniach przeglądarki.",
    ],
  },
  {
    title: "Twoje prawa",
    paragraphs: [
      "Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przeniesienia, a także prawo sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).",
      "Podanie danych jest dobrowolne. Nie podejmujemy decyzji w sposób zautomatyzowany i nie profilujemy odwiedzających.",
    ],
  },
]

export default function PrywatnoscPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="container mx-auto max-w-3xl px-4 py-12">
          <h1 className="text-4xl font-bold">Polityka prywatności</h1>
          <p className="mt-3 text-sm text-muted-foreground">Stan na 22 grudnia 2026 r.</p>
          {SECTIONS.map((section) => (
            <section key={section.title} className="mt-10 border-t pt-8">
              <h2 className="text-xl font-semibold">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
