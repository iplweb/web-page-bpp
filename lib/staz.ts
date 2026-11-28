// Rok rozpoczęcia prac nad BPP — staż systemu liczymy dynamicznie, żeby nie trzeba
// go było poprawiać co Nowy Rok.
export const ROK_STARTU = 2003

export const latRozwojuBpp = () => new Date().getFullYear() - ROK_STARTU

// "22 lata", ale "25 lat" — polska odmiana liczebnika przy rzeczowniku "rok".
export function odmienLata(n: number) {
  const jednosci = n % 10
  const dziesiatki = n % 100
  return jednosci >= 2 && jednosci <= 4 && !(dziesiatki >= 12 && dziesiatki <= 14) ? "lata" : "lat"
}
