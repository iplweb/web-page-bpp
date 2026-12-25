type Klient = {
  nazwa: string
  rodzaj: string
  /** Bez pliku logo pokazujemy skrót. */
  logo?: string
  skrot: string
  opis: string
  adres?: string
  link?: string
  /** Wspólna instalacja kilku uczelni: dodajemy odnośnik do opisu federacji. */
  federacja?: boolean
}

export const KLIENCI: Klient[] = [
  {
    nazwa: "Uniwersytet Medyczny w Lublinie",
    rodzaj: "Uczelnia medyczna",
    logo: "/images/logo-umlub-official.webp",
    skrot: "UMLUB",
    opis: "Kompleksowe zarządzanie dorobkiem naukowym pracowników uczelni medycznej, integracja z systemami krajowymi i międzynarodowymi.",
    adres: "https://bpp.umlub.pl",
    link: "Odwiedź system BPP UMLUB",
  },
  {
    nazwa: "Uniwersytet Przyrodniczy w Lublinie",
    rodzaj: "Nauki przyrodnicze",
    logo: "/images/logo-up-official.webp",
    skrot: "UP",
    opis: "Zarządzanie dorobkiem naukowym w obszarze nauk przyrodniczych i rolniczych, wsparcie procesów ewaluacyjnych.",
    adres: "https://publikacje.up.lublin.pl/",
    link: "Odwiedź system publikacji UP",
  },
  {
    nazwa: "Akademia Pożarnicza",
    rodzaj: "Uczelnia służb państwowych",
    logo: "/images/logo-apoz-official.webp",
    skrot: "APoż",
    opis: "Jedyna w Polsce uczelnia kształcąca kadry oficerskie dla Państwowej Straży Pożarnej oraz specjalistów cywilnych w zakresie bezpieczeństwa pożarowego i ochrony ludności.",
    adres: "https://bpp.apoz.edu.pl",
    link: "Odwiedź system BPP APoż",
  },
  {
    nazwa: "Uniwersytet Andrzeja Frycza Modrzewskiego w Krakowie",
    rodzaj: "Uczelnia w federacji",
    logo: "/images/logo-uafm-official.webp",
    skrot: "UAFM",
    opis: "Instalacja federacyjna: jeden system BPP wspólnie z Uniwersytetem VIZJA i Uniwersytetem Zachodnim.",
    federacja: true,
    adres: "https://nauka.uafm.edu.pl",
    link: "Odwiedź bibliografię UAFM",
  },
  {
    nazwa: "Uniwersytet VIZJA",
    rodzaj: "Uczelnia w federacji",
    logo: "/images/logo-vizja-official.webp",
    skrot: "VIZJA",
    opis: "Instalacja federacyjna: jeden system BPP wspólnie z UAFM i Uniwersytetem Zachodnim.",
    federacja: true,
    adres: "https://nauka.vizja.pl",
    link: "Odwiedź bibliografię VIZJA",
  },
  {
    nazwa: "Uniwersytet Zachodni we Wrocławiu",
    rodzaj: "Uczelnia w federacji, dawniej MWSLiT",
    logo: "/images/logo-uzw-official.webp",
    skrot: "UZW",
    opis: "Instalacja federacyjna: jeden system BPP wspólnie z UAFM i Uniwersytetem VIZJA.",
    federacja: true,
    adres: "https://nauka.mwsl.eu",
    link: "Odwiedź bibliografię UZW",
  },
  {
    nazwa: "PIWet-PIB w Puławach",
    rodzaj: "Instytut badawczy, weterynaria",
    logo: "/images/logo-piwet-official.webp",
    skrot: "PIWet",
    opis: "Państwowy Instytut Weterynaryjny — Państwowy Instytut Badawczy w Puławach. Instytut naukowo-badawczy działający od 1945 roku, posiadający status PIB od 2003 roku.",
    adres: "http://bpp.piwet.pulawy.pl/",
    link: "Odwiedź system BPP PIWet",
  },
  {
    nazwa: "IPIŚ PAN w Zabrzu",
    rodzaj: "Instytut Polskiej Akademii Nauk",
    logo: "/images/logo-ipis-official.webp",
    skrot: "IPIŚ",
    opis: "Instytut Podstaw Inżynierii Środowiska Polskiej Akademii Nauk. System działa w sieci wewnętrznej, dlatego nie ma tu odnośnika.",
  },
  {
    nazwa: "Instytut Hematologii i Transfuzjologii",
    rodzaj: "Instytut badawczy, medycyna",
    skrot: "IHiT",
    opis: "Bibliografia instytutu w Warszawie. System działa w sieci wewnętrznej, dlatego nie ma tu odnośnika.",
  },
]
