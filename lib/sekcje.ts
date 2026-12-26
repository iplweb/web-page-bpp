// Sekcje dłuższych stron: pasek zakładek pod menu (komputer) i „Na tej stronie”
// w menu telefonu. Pierwszy element to `id` sekcji na stronie, drugi — nazwa zakładki.
export const SEKCJE: Record<string, [id: string, nazwa: string][]> = {
  "/": [
    ["schemat", "Wymiana danych"],
    ["mozliwosci", "Możliwości"],
    ["raporty", "Raporty"],
    ["wyszukiwanie-ai", "Wyszukiwanie AI"],
    ["nowosci", "Nowości"],
    ["w-skrocie", "BPP w skrócie"],
  ],
  "/o-systemie": [
    ["opis", "Opis"],
    ["architektura", "Architektura"],
    ["integracje", "Integracje"],
    ["licencja", "Licencja i koszt"],
  ],
  "/wymagania": [
    ["serwer", "Serwer"],
    ["system", "System operacyjny"],
    ["uzytkownicy", "Użytkownicy"],
  ],
  "/bezpieczenstwo": [
    ["dane", "Dane i kopie"],
    ["logowanie-2fa", "Logowanie i 2FA"],
    ["ochrona", "Ochrona i aktualizacje"],
    ["rodo", "RODO"],
    ["dla-it", "Dla działu IT"],
  ],
  "/odczyt-pdf": [
    ["przyklad", "Od pliku do rekordu"],
    ["autor", "Dla autora"],
    ["redaktor", "Dla redaktora"],
    ["technologia", "Technologia i wymagania"],
  ],
  "/wyszukiwanie-ai": [
    ["pytanie", "1. Pytanie"],
    ["zapytanie", "2. Zapytanie"],
    ["wynik", "3. Wynik"],
    ["poprawki", "4. Poprawki"],
    ["dane-i-koszty", "Dostęp, dane i koszty"],
  ],
  "/rozmowa-z-baza": [
    ["przebieg", "Przebieg rozmowy"],
    ["pytania", "O co zapytać"],
    ["wyniki-rozmowy", "Wyniki"],
    ["dane-i-koszty", "Dostęp, dane i koszty"],
  ],
  "/bpp-ai": [
    ["podlaczenie", "Podłączenie"],
    ["po-co", "Po co"],
    ["przyklady", "Przykłady"],
    ["edycja", "Edycja publikacji"],
    ["bezpieczenstwo", "Dane i bezpieczeństwo"],
    ["bpp-mcp", "BPP w intranecie"],
  ],
  "/dane-z-pbn": [
    ["pbn", "PBN: połączenie"],
    ["pbn-dane", "PBN: pobieranie"],
    ["polon", "POL-on"],
    ["pojedyncze", "Pojedyncze prace"],
  ],
  "/cennik": [
    ["budzet", "Budżet"],
    ["koszt-calkowity", "Koszt na 3–5 lat"],
    ["ewaluacja", "Ewaluacja"],
    ["rabaty", "Rabaty"],
  ],
  "/przetargi": [
    ["opz", "Wzór opisu zamówienia"],
    ["pulapki", "Kryteria: na co uważać"],
    ["wartosc", "Szacowanie wartości"],
    ["wnioski", "Fragmenty do wniosków"],
  ],
  "/harmonogram": [
    ["harmonogram", "Kroki wdrożenia"],
    ["migracja", "Migracja danych"],
  ],
  "/demo": [
    ["zamow", "Zamów demo"],
    ["samodzielnie", "Postaw demo samodzielnie"],
  ],
  "/wsparcie": [
    ["baza-wiedzy", "Baza wiedzy i dokumentacja"],
    ["kanaly", "Kanały wsparcia"],
    ["dlaczego", "Dlaczego my"],
  ],
}
