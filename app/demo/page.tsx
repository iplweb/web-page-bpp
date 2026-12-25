"use client"

import { BookingLink } from "@/components/booking-link"
import { trackEvent } from "@/components/site-events"
import type React from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"
import { useState } from "react"
import { Mail, Calendar } from "lucide-react"
import { COMPANY, COMPANY_LINE } from "@/lib/company"

const INSTITUTION_TYPES: Record<string, string> = {
  university: "Uniwersytet",
  institute: "Instytut",
  research: "Placówka badawczo-naukowa",
  "other-evaluated": "Inny (podlegający ewaluacji)",
  "other-not-evaluated": "Inny (nie podlegający ewaluacji)",
}

export default function DemoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    institution: "",
    position: "",
    phone: "",
    institutionType: "",
    plannedDeploymentDate: "",
    description: "",
    hasCurrentSystem: false,
    needsMigration: false,
    needsPbnMigration: false,
    hasInstitutionalLogin: false,
  })

  const [sent, setSent] = useState(false)

  // The form sends nothing by itself: it opens the visitor's mail program with a
  // ready message, so no third-party mail service sees the data.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const yes = (value: boolean) => (value ? "tak" : "nie")
    const body = [
      `Imię i nazwisko: ${formData.name}`,
      `E-mail: ${formData.email}`,
      `Uczelnia/instytucja: ${formData.institution}`,
      formData.position && `Stanowisko: ${formData.position}`,
      formData.phone && `Telefon: ${formData.phone}`,
      formData.institutionType && `Typ instytucji: ${INSTITUTION_TYPES[formData.institutionType] ?? formData.institutionType}`,
      formData.plannedDeploymentDate && `Planowany termin wdrożenia: ${formData.plannedDeploymentDate}`,
      `Obecnie inny system do publikacji: ${yes(formData.hasCurrentSystem)}`,
      `Migracja danych z obecnego systemu: ${yes(formData.needsMigration)}`,
      `Migracja z PBN: ${yes(formData.needsPbnMigration)}`,
      `Logowanie instytucjonalne: ${yes(formData.hasInstitutionalLogin)}`,
      formData.description && `\nDodatkowe informacje:\n${formData.description}`,
    ]
      .filter(Boolean)
      .join("\n")
    const subject = `BPP: wniosek o serwis demo — ${formData.institution}`
    trackEvent("Demo: wniosek")
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <div className="container pb-24">
          <div className="pas">
            <h1>Zamów serwis demo</h1>
            <p>
              Przygotujemy dla Waszej instytucji serwis demonstracyjny BPP, na którym przetestujecie system na
              własnych przykładach.
            </p>
          </div>

          <div className="mb-16 grid items-start gap-x-14 gap-y-10 lg:grid-cols-[8fr_4fr]">
            <div className="bg-secondary p-6 lg:order-2">
              <Card className="border-t-0 !p-0">
                <CardHeader>
                  <CardTitle>Planujesz wdrożenie?</CardTitle>
                  <CardDescription>
                    Demo pokazuje, jak działa system. Do wyceny wdrożenia potrzebujemy kilku informacji o Waszej
                    instytucji.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>
                    Kwestionariusz wdrożeniowy zbiera je w jednym miejscu: gdzie ma działać serwer, jak logują się
                    użytkownicy, skąd przenosimy dane, połączenie z PBN, termin i tryb zakupu. Wypełnienie zajmuje
                    kilka minut, a odpowiedzi wysyłasz e-mailem albo zapisujesz w pliku.
                  </p>
                  <Link
                    href="/kwestionariusz" className="inline-flex min-h-12 items-center border-2 border-foreground bg-foreground px-5 py-2.5 font-semibold text-white hover:bg-[#4a240d]"
                  >
                    Wypełnij kwestionariusz wdrożeniowy
                  </Link>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Dedykowany serwis demo</CardTitle>
                  <CardDescription>Zamów serwis demo dostosowany do Twojej uczelni</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* ... existing form fields ... */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="mb-2">Imię i nazwisko *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="mb-2">E-mail *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="institution" className="mb-2">Nazwa uczelni/instytucji *</Label>
                      <Input
                        id="institution"
                        value={formData.institution}
                        onChange={(e) => handleInputChange("institution", e.target.value)}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="position" className="mb-2">Stanowisko</Label>
                        <Input
                          id="position"
                          value={formData.position}
                          onChange={(e) => handleInputChange("position", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="mb-2">Telefon</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="institutionType" className="mb-2">Typ instytucji</Label>
                      <Select onValueChange={(value) => handleInputChange("institutionType", value)}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Wybierz typ" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="university">Uniwersytet</SelectItem>
                          <SelectItem value="institute">Instytut</SelectItem>
                          <SelectItem value="research">Placówka badawczo-naukowa</SelectItem>
                          <SelectItem value="other-evaluated">Inny (podlegający ewaluacji)</SelectItem>
                          <SelectItem value="other-not-evaluated">Inny (nie podlegający ewaluacji)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="plannedDeploymentDate" className="mb-2">Planowany termin wdrożenia</Label>
                      <Input
                        id="plannedDeploymentDate"
                        type="date"
                        value={formData.plannedDeploymentDate}
                        onChange={(e) => handleInputChange("plannedDeploymentDate", e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="description" className="mb-2">Dodatkowe informacje</Label>
                      <Textarea
                        id="description"
                        placeholder="Opisz swoje potrzeby, obecny system, planowany termin wdrożenia..."
                        value={formData.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                        rows={4}
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="hasCurrentSystem"
                          checked={formData.hasCurrentSystem}
                          onCheckedChange={(checked) => handleInputChange("hasCurrentSystem", checked as boolean)}
                        />
                        <Label htmlFor="hasCurrentSystem" className="text-sm">
                          Posiadamy obecnie inny system do zarządzania publikacjami
                        </Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="needsMigration"
                          checked={formData.needsMigration}
                          onCheckedChange={(checked) => handleInputChange("needsMigration", checked as boolean)}
                        />
                        <Label htmlFor="needsMigration" className="text-sm">
                          Potrzebujemy migracji danych z obecnego systemu
                        </Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="needsPbnMigration"
                          checked={formData.needsPbnMigration}
                          onCheckedChange={(checked) => handleInputChange("needsPbnMigration", checked as boolean)}
                        />
                        <Label htmlFor="needsPbnMigration" className="text-sm">
                          Potrzebujemy migracji z PBN
                        </Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="hasInstitutionalLogin"
                          checked={formData.hasInstitutionalLogin}
                          onCheckedChange={(checked) => handleInputChange("hasInstitutionalLogin", checked as boolean)}
                        />
                        <Label htmlFor="hasInstitutionalLogin" className="text-sm">
                          Korzystamy z logowania instytucjonalnego OpenID/Office365/LDAP/inne
                        </Label>
                      </div>

                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      <Mail className="mr-2 h-4 w-4" />
                      Przygotuj wiadomość e-mail
                    </Button>

                    <div aria-live="polite">
                      {sent && (
                        <p className="border border-green-200 bg-green-50 p-3 text-sm text-green-800">
                          Otworzyliśmy Twój program pocztowy z gotową wiadomością. Wyślij ją, a skontaktujemy się z Państwem.
                          Jeśli program się nie otworzył, napisz na{" "}
                          <a href={`mailto:${COMPANY.email}`} className="underline">
                            {COMPANY.email}
                          </a>
                          .
                        </p>
                      )}
                    </div>

                    <div className="border p-4 text-xs text-muted-foreground">
                      <p className="font-medium text-foreground">Informacja o danych osobowych</p>
                      <p className="mt-1">
                        Formularz nic nie wysyła sam: przygotowuje wiadomość w Twoim programie pocztowym. Administratorem
                        danych z wysłanej wiadomości jest {COMPANY_LINE}. Wykorzystujemy je, aby przygotować serwis demo
                        i odpowiedzieć (art. 6 ust. 1 lit. b RODO) oraz utrzymywać kontakt z instytucją (art. 6 ust. 1
                        lit. f RODO). Wiadomość trafia do skrzynki obsługiwanej przez Google (Google Workspace); dane
                        mogą być przetwarzane poza EOG z zabezpieczeniami przewidzianymi w RODO. Jeśli nie zawrzemy
                        umowy, usuwamy korespondencję po 12 miesiącach. Masz prawo dostępu do danych, ich sprostowania,
                        usunięcia, ograniczenia przetwarzania, przeniesienia i sprzeciwu oraz skargi do Prezesa UODO.
                        Podanie danych jest dobrowolne, ale bez adresu e-mail nie odpowiemy. Więcej w{" "}
                        <Link href="/prywatnosc" className="underline">
                          polityce prywatności
                        </Link>
                        .
                      </p>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="pasmo">
            <h2 className="mb-4">Potrzebujesz więcej informacji?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl">
              Skontaktuj się z nami, aby omówić szczegóły wdrożenia lub uzyskać pomoc w testowaniu systemu. Rozmowa
              jest bezpłatna.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg">
                <Link href="/kontakt">Skontaktuj się z nami</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <BookingLink>
                  <Calendar className="mr-2 h-4 w-4" />
                  Umów spotkanie
                </BookingLink>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
