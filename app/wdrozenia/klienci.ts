type Klient = {
  nazwa: string
  rodzaj: string
  /** Bez pliku logo pokazujemy skrót. */
  logo?: string
  skrot: string
  opis: string
  /** Bez adresu: instalacja w sieci wewnętrznej, osobna sekcja na stronie. */
  adres?: string
  /** Liczba prac z dnia ZAPAS_Z_DNIA: pokazujemy ją, gdy API nigdy jeszcze nie odpowiedziało. */
  prace?: number
  link?: string
  /** Wspólna instalacja kilku uczelni: pokazujemy je razem, w jednej ramce. */
  federacja?: boolean
}

export const ZAPAS_Z_DNIA = Date.parse("2026-12-25T18:52:00+01:00")

export const KLIENCI: Klient[] = [
  {
    nazwa: "Uniwersytet Medyczny w Lublinie",
    rodzaj: "Uczelnia medyczna",
    logo: "/images/logo-umlub-official.webp",
    skrot: "UMLUB",
    opis: "Wyrósł z Uniwersytetu Marii Curie-Skłodowskiej. Wydział Lekarski był jednym z czterech, od których UMCS zaczynał w 1944 roku, a kilka miesięcy później doszedł Farmaceutyczny. W 1950 roku oba utworzyły osobną Akademię Medyczną, która od 2008 roku jest uniwersytetem. Ma największą bazę na tej liście, a w niej ponad 70 tysięcy autorów i współautorów.",
    adres: "https://bpp.umlub.pl",
    prace: 119413,
    link: "Odwiedź system BPP UMLUB",
  },
  {
    nazwa: "Uniwersytet Przyrodniczy w Lublinie",
    rodzaj: "Nauki przyrodnicze",
    logo: "/images/logo-up-official.webp",
    skrot: "UP",
    opis: "Ma ten sam początek co sąsiad: wydziały rolny i weterynaryjny też należały do pierwszej czwórki UMCS z 1944 roku. Od 1955 roku to osobna uczelnia. Prowadzi klinikę weterynaryjną, klinikę roślin i ośrodek jeździecki, a w jednej bibliografii spotykają się tu rolnictwo, weterynaria i nauka o żywności.",
    adres: "https://publikacje.up.lublin.pl/",
    prace: 63072,
    link: "Odwiedź system publikacji UP",
  },
  {
    nazwa: "Akademia Pożarnicza",
    rodzaj: "Uczelnia służb państwowych",
    logo: "/images/logo-apoz-official.webp",
    skrot: "APoż",
    opis: "Pierwszy kurs w 1939 roku miał 37 słuchaczy. Dziś Akademia kształci oficerów Państwowej Straży Pożarnej i specjalistów od bezpieczeństwa cywilnego. Na koniec studiów oficerskich jest się naraz magistrem inżynierem i młodszym kapitanem.",
    adres: "https://bpp.apoz.edu.pl",
    prace: 2395,
    link: "Odwiedź system BPP APoż",
  },
  {
    nazwa: "Uniwersytet Andrzeja Frycza Modrzewskiego w Krakowie",
    rodzaj: "Uniwersytet",
    logo: "/images/logo-uafm-official.webp",
    skrot: "UAFM",
    opis: "Patron uczelni, Andrzej Frycz Modrzewski, pisał w XVI wieku o naprawie Rzeczypospolitej tak odważnie, że jego dzieło trafiło do indeksu ksiąg zakazanych. Dziś publikuje się tu bez przeszkód. Uczelnia działa od 2000 roku, a w 2015 roku jako pierwsza niepubliczna w Polsce dostała zgodę na kierunek lekarski.",
    federacja: true,
    adres: "https://nauka.uafm.edu.pl",
    prace: 3427,
    link: "Odwiedź bibliografię UAFM",
  },
  {
    nazwa: "Uniwersytet VIZJA",
    rodzaj: "Uniwersytet",
    logo: "/images/logo-vizja-official.webp",
    skrot: "VIZJA",
    opis: "Zaczynała w 2001 roku w Warszawie od finansów i zarządzania. W 2022 roku jako pierwsza niepubliczna uczelnia w Polsce dostała zgodę na kierunek farmacja, a od 2025 roku jest uniwersytetem. Skoro Uniwersytet ma wizję, to wygodnie, żeby miał też bibliografię.",
    federacja: true,
    adres: "https://nauka.vizja.pl",
    prace: 2426,
    link: "Odwiedź bibliografię VIZJA",
  },
  {
    nazwa: "Uniwersytet Zachodni we Wrocławiu",
    rodzaj: "dawniej MWSLiT",
    logo: "/images/logo-uzw-official.webp",
    skrot: "UZW",
    opis: "Powstał w 2001 roku jako Międzynarodowa Wyższa Szkoła Logistyki i Transportu i dostał za to nagrodę premiera Francji. Uczy, jak dowieźć wszystko na czas i na miejsce. Obecnie najmniejsza baza na liście, ale każda duża biblioteka zaczynała od pierwszej półki.",
    federacja: true,
    adres: "https://nauka.mwsl.eu",
    prace: 477,
    link: "Odwiedź bibliografię UZW",
  },
  {
    nazwa: "PIWet-PIB w Puławach",
    rodzaj: "Instytut badawczy, weterynaria",
    logo: "/images/logo-piwet-official.webp",
    skrot: "PIWet",
    opis: "Powołany dekretem w czerwcu 1945 roku. Dziś bada choroby zakaźne zwierząt oraz bezpieczeństwo żywności i pasz, a cztery jego laboratoria są referencyjne dla Światowej Organizacji Zdrowia Zwierząt.",
    adres: "http://bpp.piwet.pulawy.pl/",
    prace: 1929,
    link: "Odwiedź system BPP PIWet",
  },
  {
    nazwa: "IPIŚ PAN w Zabrzu",
    rodzaj: "Instytut Polskiej Akademii Nauk",
    logo: "/images/logo-ipis-official.webp",
    skrot: "IPIŚ",
    opis: "Instytut Podstaw Inżynierii Środowiska działa od 1961 roku. Wyrósł z badań nad skutkami uprzemysłowienia Górnego Śląska, a jego naukowcy pomogli zdefiniować inżynierię środowiska jako dyscyplinę.",
  },
  {
    nazwa: "Instytut Hematologii i Transfuzjologii",
    rodzaj: "Instytut badawczy, medycyna",
    skrot: "IHiT",
    opis: "Założony w 1951 roku w Warszawie. Leczy i bada choroby krwi, a także sprawuje nadzór merytoryczny nad krwiodawstwem w całej Polsce.",
  },
]
