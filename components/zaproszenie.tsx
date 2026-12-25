import Link from "next/link"
import { BookingLink } from "@/components/booking-link"
import { Button } from "@/components/ui/button"

/** Brązowy pas na końcu strony: umów spotkanie, demo, kontakt. */
export function Zaproszenie({ children }: { children: React.ReactNode }) {
  const outline = "border-white text-white hover:border-white hover:bg-white hover:text-foreground"
  return (
    <section className="sekcja bg-[var(--braz)] text-white">
      <div className="container uklad">
        <h2>Chcesz zobaczyć BPP u siebie?</h2>
        <div>
          <p className="text-lg">{children}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button
              size="lg"
              asChild
              className="border-[var(--pomarancz)] bg-[var(--pomarancz)] text-foreground hover:border-white hover:bg-white"
            >
              <BookingLink>Umów spotkanie</BookingLink>
            </Button>
            <Button size="lg" variant="outline" className={outline} asChild>
              <Link href="/demo">Zamów serwis demo</Link>
            </Button>
            <Button size="lg" variant="outline" className={outline} asChild>
              <Link href="/kontakt">Skontaktuj się</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
