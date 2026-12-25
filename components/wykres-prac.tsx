"use client"

import { Pause } from "lucide-react"
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react"

/** Najpierw licznik szybko dobiega od zera do początku wykresu, potem rośnie razem z nim. */
const ROZBIEG = 1300
const CZAS = 5000
const SZER = 560
/** Połowa szerokości napisu z rokiem pod osią. */
const POL_ROKU = 21
const WYS = 340
/** Ile najwyżej cyfr mija bębenek: jedności najwięcej, każdy następny mniej, żeby nie szły równym krokiem. */
const najwyzejCyfr = (rzad: number) => 44 - 6 * rzad

/** Wysokość jednego schodka linii instalacji: ma własną skalę, dlatego liczby stoją przy samej linii. */
const SCHODEK = 26

export type Punkt = { rok: number; prace: number }
export type Instalacje = { rok: number; ile: number; doszly: string }

const zapis = (n: number) => n.toLocaleString("pl-PL", { useGrouping: true })
const lagodnie = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

/** Odwrotność łagodnego przebiegu: w którym momencie czoło wykresu mija dane miejsce. */
const kiedy = (u: number) => (u < 0.5 ? Math.cbrt(u / 4) : 1 - Math.cbrt(2 * (1 - u)) / 2)

/** Kartki na wykresie, jednostki jak w SVG: 70 stosów obok siebie, każdy na kilka kartek w głąb. */
const KARTKA = { szer: 8, wys: 5, odstep: 1 }
const WARSTWY = 9
/** Na słabszym sprzęcie kartek jest mniej, za to większych: kolejne powiększenia i próg średniego czasu klatki (ms). */
const POWIEKSZENIA = [1, 2, 3.5]
const ZA_WOLNO = 36
const PROBA_KLATEK = 10
/** Ile przed linią wykresu ląduje pierwsza kartka stosu i ile trwa lot najszybszej. */
const WYPRZEDZENIE = 550
const LOT = 700
/** Po ostatniej kartce przez stosy przechodzi fala, a pod jej koniec wszystko tąpnie. */
const FALA = 1100
/** Kartka (i cała scena po tąpnięciu) wraca na miejsce jak na sprężynie. */
const SPREZYNA = 38
const OPOR = 5.5
/** Zasięg podmuchu kursora, wybuchu po kliknięciu i błysku nowej instalacji, w jednostkach SVG. */
const PODMUCH = 38
const WYBUCH = 190
const BLYSK = 62
/** Gdzie na przedniej ścianie układa się logo BPP (kwadrat; lewy i górny brzeg). */
const LOGO = { x: 340, y: WYS - 274, bok: 216 }

/** Scena 3D: odległość oka, pomniejszenie i kąty (stopnie) na początku i na końcu rysowania. */
const OKO = 1400
const POMNIEJSZENIE = 0.92
const OD_KATA = { a: -8, b: 34 }
const DO_KATA = { a: -13, b: -27 }
/** Kolejne widoki pod przyciskiem „Obróć”: na wprost, z lewej i wyjściowy z prawej. */
const WIDOKI = [{ a: 0, b: 0 }, { a: -22, b: 38 }, DO_KATA]

/** Górny brzeg SVG: nad wykresem stoją podpisy kresek. */
const GORA = -70
/** Środek SVG: wokół niego obraca się scena. */
const SRODEK = { x: SZER / 2, y: GORA + (WYS + 60 - GORA) / 2 }
const ROGI = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
]

type Sciana = "bok" | "gora" | "przod"
const SCIANY: Sciana[] = ["bok", "gora", "przod"]
const KOLOR: Record<Sciana, string> = { bok: "#eeb97e", gora: "#ffe6c7", przod: "#fff" }

type Kartka = {
  sciana: Sciana
  /** Środek kartki; z rośnie w stronę patrzącego, przód wykresu ma z = 0. */
  x: number
  y: number
  z: number
  /** Położenie w stosie: 0 na dole, 1 na szczycie. */
  wysoko: number
  laduje: number
  lot: number
  skad: [number, number]
  luk: number
  obrot: number
  /** Wychylenie z miejsca w stosie: przesunięcie i kąt, a po nich ich prędkości. */
  dx: number
  dy: number
  dz: number
  kat: number
  vx: number
  vy: number
  vz: number
  vkat: number
  niebieska: boolean
  /** Kawałek logo BPP na tej kartce: lewy i górny róg wycinka w obrazku. */
  wycinek?: [number, number]
}

const naMiejsce = (k: Kartka) => {
  k.dx = k.dy = k.dz = k.kat = k.vx = k.vy = k.vz = k.vkat = 0
  k.niebieska = false
}

/** Suma prac i wykres, który rośnie razem z nią. Bez JS i przy ograniczonym ruchu widać od razu stan końcowy. */
export function WykresPrac({
  punkty,
  instalacje,
  openSource,
  wsparcieAi,
  ewaluacje,
  children,
}: {
  punkty: Punkt[]
  instalacje: Instalacje[]
  openSource: number
  wsparcieAi: number
  ewaluacje: { od: number; do: number }[]
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const akcje = useRef<{ stopLubOdNowa: () => void; obroc: () => void; rozsyp: () => void } | null>(null)
  const [gra, setGra] = useState(true)
  /** Menu pod prawym przyciskiem myszy; z klawiatury pokazuje się samo, gdy dostanie fokus. */
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null)
  useEffect(() => {
    if (!menu) return
    const zamknij = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !(e.target as Element).closest?.(".sterowanie"))
        setMenu(null)
    }
    document.addEventListener("pointerdown", zamknij)
    document.addEventListener("keydown", zamknij)
    return () => {
      document.removeEventListener("pointerdown", zamknij)
      document.removeEventListener("keydown", zamknij)
    }
  }, [menu])
  const wybierz = (akcja: "stopLubOdNowa" | "obroc" | "rozsyp") => () => {
    akcje.current?.[akcja]()
    setMenu(null)
  }
  const pierwszy = punkty[0]
  const ostatni = punkty[punkty.length - 1]
  const cyfry = String(ostatni.prace).length
  const x = (rok: number) => ((rok - pierwszy.rok) / (ostatni.rok - pierwszy.rok)) * SZER
  const y = (prace: number) => WYS - (prace / ostatni.prace) * WYS
  const linia = punkty.map((p, i) => `${i ? "L" : "M"}${x(p.rok).toFixed(1)} ${y(p.prace).toFixed(1)}`).join("")
  const yInstalacji = (ile: number) => WYS - ile * SCHODEK
  // Punkty prac to koniec roku, a instalacja rusza w jego trakcie, stąd pół roku wcześniej.
  const xStartu = (rok: number) => Math.max(x(rok - 0.5), 0)
  const schodki =
    instalacje.map((s, i) => (i ? `H${xStartu(s.rok).toFixed(1)}V` : `M${xStartu(s.rok)} `) + yInstalacji(s.ile)).join("") +
    `H${SZER}`
  const kreski = [
    { rok: openSource - 1, podpis: `Open source od ${openSource}`, y: 32 },
    ...ewaluacje.map((o, i) => ({ rok: o.do, podpis: `${["I", "II", "III"][i]} ewaluacja`, y: 6 - 26 * i })),
    // W środku roku, bo na jego początku stoi już kreska drugiej ewaluacji.
    { rok: wsparcieAi - 0.5, podpis: `Wsparcie AI od ${wsparcieAi}`, y: -46 },
  ]
  const dzis = instalacje[instalacje.length - 1]

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.gotowe = ""
      return
    }
    const a = punkty[0]
    const z = punkty[punkty.length - 1]
    const bebenki = [...el.querySelectorAll<HTMLElement>("[data-rzad]")].map((pasek) => {
      const rzad = Number(pasek.dataset.rzad)
      const potega = 10 ** rzad
      const meta = Math.floor(z.prace / potega)
      const droga = Math.min(meta - Math.floor(a.prace / potega), najwyzejCyfr(rzad))
      // Rozbieg zaczyna się na zerze; niższe rzędy robią przy tym jeden lub dwa pełne obroty.
      const start = meta - droga
      const obroty = Math.min(2, Math.floor(start / 10), Math.max(0, 4 - rzad))
      return { pasek, meta, droga, rozbieg: (start % 10) + 10 * obroty }
    })
    const odslona = el.querySelector<SVGRectElement>("[data-odslona]")
    const napisRoku = el.querySelector<SVGTextElement>("[data-rok]")
    const napisPoczatku = el.querySelector<SVGTextElement>("[data-poczatek]")
    const podpisy = [...el.querySelectorAll<SVGTextElement>("[data-od]")]
    const pole = el.querySelector<SVGPathElement>("[data-pole]")
    const liczba = el.querySelector<HTMLElement>("[data-suma]")
    const svg = el.querySelector("svg")
    const scena = el.querySelector<HTMLElement>("[data-scena]")
    const plotno = el.querySelector("canvas")
    const ctx = plotno?.getContext("2d")
    if (!pole || !liczba || !svg || !scena || !plotno || !ctx) return
    const naWysokosc = (px: number) => {
      const rok = a.rok + (px / SZER) * (z.rok - a.rok)
      const i = Math.min(Math.max(1, punkty.findIndex((p) => p.rok >= rok)), punkty.length - 1)
      const [p, q] = [punkty[i - 1], punkty[i]]
      return ((p.prace + ((q.prace - p.prace) * (rok - p.rok)) / (q.rok - p.rok)) / z.prace) * WYS
    }
    const KONIEC = ROZBIEG + CZAS
    let kartki: Kartka[] = []
    let poziom = 0
    let rozmiarKartki = KARTKA
    const poloz = (sciana: Sciana, x: number, y: number, z: number, wysoko: number, laduje: number) =>
      kartki.push({
        sciana,
        x,
        y,
        z,
        wysoko,
        laduje: laduje + Math.random() * 100,
        lot: LOT + Math.random() * 500,
        skad: [Math.random(), Math.random()],
        luk: 0.4 + Math.random() * 0.9,
        obrot: (Math.random() - 0.5) * 14,
        dx: 0,
        dy: 0,
        dz: 0,
        kat: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        vkat: 0,
        niebieska: false,
      })
    const uloz = () => {
      const razy = POWIEKSZENIA[poziom]
      rozmiarKartki = { szer: KARTKA.szer * razy, wys: KARTKA.wys * razy, odstep: KARTKA.odstep }
      const warstwy = Math.round(WARSTWY / razy)
      kartki = []
      for (let kx = 0; kx < SZER; kx += rozmiarKartki.szer) {
        const ile = Math.floor(naWysokosc(kx + rozmiarKartki.szer / 2) / rozmiarKartki.wys)
        const czolo = ROZBIEG - WYPRZEDZENIE + kiedy(kx / SZER) * CZAS
        const x = kx + rozmiarKartki.szer / 2
        for (let n = 0; n < ile; n++) {
          const [y, wysoko] = [WYS - (n + 0.5) * rozmiarKartki.wys, n / ile]
          const laduje = czolo + wysoko * (WYPRZEDZENIE - 100)
          poloz("przod", x, y, 0, wysoko, laduje)
          // Środka bryły nie widać, więc w głąb idą tylko skrajne stosy i wierzch.
          const krawedz = kx === 0 ? 0 : kx + rozmiarKartki.szer >= SZER ? SZER : null
          if (krawedz === null) continue
          for (let w = 0; w < warstwy; w++) poloz("bok", krawedz, y, -(w + 0.5) * rozmiarKartki.szer, wysoko, laduje)
        }
        for (let w = 0; w < warstwy; w++)
          poloz("gora", x, WYS - ile * rozmiarKartki.wys, -(w + 0.5) * rozmiarKartki.szer, 1, czolo + WYPRZEDZENIE - 100)
      }
      kartki.sort((k, l) => SCIANY.indexOf(k.sciana) - SCIANY.indexOf(l.sciana))
      potnijLogo()
    }
    const logo = new window.Image()
    /** Ile pikseli obrazka przypada na jednostkę SVG. */
    let pikseli = 0
    /** Przydziela kartkom z przedniej ściany ich kawałki logo. Poza rysunkiem kartka zostaje zwykła, biała. */
    const potnijLogo = () => {
      if (!pikseli) return
      const probka = document.createElement("canvas")
      probka.width = probka.height = LOGO.bok
      const p = probka.getContext("2d", { willReadFrequently: true })
      if (!p) return
      p.drawImage(logo, 0, 0, LOGO.bok, LOGO.bok)
      const piksele = p.getImageData(0, 0, LOGO.bok, LOGO.bok).data
      const { szer, wys } = rozmiarKartki
      for (const k of kartki) {
        if (k.sciana !== "przod") continue
        const [lewy, gorny] = [k.x - szer / 2 - LOGO.x, k.y - wys / 2 - LOGO.y]
        let rysunek = false
        for (let y = Math.max(Math.ceil(gorny), 0); y < Math.min(gorny + wys, LOGO.bok) && !rysunek; y++)
          for (let x = Math.max(Math.ceil(lewy), 0); x < Math.min(lewy + szer, LOGO.bok) && !rysunek; x++)
            rysunek = piksele[(y * LOGO.bok + x) * 4 + 3] >= 12
        if (rysunek) k.wycinek = [lewy * pikseli, gorny * pikseli]
      }
    }
    logo.onload = () => {
      pikseli = logo.naturalWidth / LOGO.bok
      potnijLogo()
      if (!dziala) rysujKartki(czas)
    }
    logo.src = "/images/logo-bpp-ikona.png"
    const nowe = [...el.querySelectorAll<SVGGElement>("[data-nowa]")]
    uloz()
    let klatka = 0
    let start: number | null = null

    /** r: postęp rozbiegu, e: postęp wykresu (oba od 0 do 1). */
    const rysuj = (r: number, e: number) => {
      for (const { pasek, meta, droga, rozbieg } of bebenki) {
        const miejsce = meta - droga * (1 - e) - rozbieg * (1 - r)
        pasek.style.transform = `translateY(${(-(miejsce % 10) * 100) / 11}%)`
      }
      const px = e * SZER
      const rok = Math.floor(a.rok + (z.rok - a.rok) * e + 0.001)
      odslona?.setAttribute("width", String(px))
      for (const podpis of podpisy) {
        const widac = px >= Number(podpis.dataset.od)
        // Łagodnie tylko się pojawia; na starcie znika od razu, bez mrugnięcia.
        podpis.style.transition = widac ? "" : "none"
        podpis.style.opacity = widac ? "1" : "0"
      }
      // Bieżący rok jedzie pod osią; stały napis z pierwszym rokiem czeka, aż zwolni się miejsce.
      if (napisPoczatku) napisPoczatku.style.opacity = px > 4 * POL_ROKU ? "1" : "0"
      if (napisRoku) {
        napisRoku.textContent = String(rok)
        napisRoku.setAttribute("x", String(Math.min(Math.max(px, POL_ROKU), SZER - POL_ROKU)))
      }
    }
    /** Kąty sceny w stopniach i jej opad po tąpnięciu. Użytkownik może przejąć obrót. */
    const kamera = { a: OD_KATA.a, b: OD_KATA.b, opad: 0, vopad: 0, reczna: false, widok: 0 }
    let cel: { a: number; b: number } | null = null
    let rzut = { sa: 0, ca: 1, sb: 0, cb: 1 }
    /** Ten sam rzut co `transform` nałożony na SVG, żeby linie i kartki trzymały się razem. */
    const naEkran = (x: number, y: number, z: number): [number, number] => {
      const [px, py, pz] = [(x - SRODEK.x) * POMNIEJSZENIE, (y - SRODEK.y) * POMNIEJSZENIE, z * POMNIEJSZENIE]
      const x1 = px * rzut.cb + pz * rzut.sb
      const z1 = pz * rzut.cb - px * rzut.sb
      const y2 = py * rzut.ca - z1 * rzut.sa
      const s = OKO / (OKO - (py * rzut.sa + z1 * rzut.ca))
      return [SRODEK.x + x1 * s, SRODEK.y + y2 * s + kamera.opad]
    }

    /** Kartki w locie i w stosach. Płótno leży pod tekstem i osią, więc niczego nie zasłania. */
    const rysujKartki = (t: number) => {
      const ramka = plotno.getBoundingClientRect()
      const gestosc = Math.min(window.devicePixelRatio || 1, poziom ? 1 : 2)
      const [w, h] = [Math.round(ramka.width * gestosc), Math.round(ramka.height * gestosc)]
      if (plotno.width !== w || plotno.height !== h) {
        plotno.width = w
        plotno.height = h
      }
      const wykres = scena.getBoundingClientRect()
      const skala = wykres.width / svg.viewBox.baseVal.width
      const [ka, kb] = [(kamera.a * Math.PI) / 180, (kamera.b * Math.PI) / 180]
      rzut = { sa: Math.sin(ka), ca: Math.cos(ka), sb: Math.sin(kb), cb: Math.cos(kb) }
      svg.style.transform = `translateY(${kamera.opad * skala}px) perspective(${OKO * skala}px) rotateX(${kamera.a}deg) rotateY(${kamera.b}deg) scale(${POMNIEJSZENIE})`

      // Dalej liczymy w jednostkach SVG, płótno samo je przeskaluje.
      const x0 = wykres.left - ramka.left - svg.viewBox.baseVal.x * skala
      const y0 = wykres.top - ramka.top - svg.viewBox.baseVal.y * skala
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, w, h)
      ctx.setTransform(gestosc * skala, 0, 0, gestosc * skala, gestosc * x0, gestosc * y0)
      const zrodlo = liczba.getBoundingClientRect()
      const [zx, zy] = [(zrodlo.left - ramka.left - x0) / skala, (zrodlo.top - ramka.top - y0) / skala]
      const [zw, zh] = [zrodlo.width / skala, zrodlo.height / skala]
      const [ps, pw] = [(rozmiarKartki.szer - rozmiarKartki.odstep) / 2, (rozmiarKartki.wys - rozmiarKartki.odstep) / 2]

      const niebieskie = new Path2D()
      const zLogo: { rogi: [number, number][]; wycinek: [number, number] }[] = []
      const wLocie = new Path2D()
      const czworokat = (gdzie: Path2D, rogi: [number, number][]) => {
        gdzie.moveTo(...rogi[0])
        for (const rog of rogi.slice(1)) gdzie.lineTo(...rog)
        gdzie.closePath()
      }
      for (const sciana of SCIANY) {
        const lezace = new Path2D()
        for (const k of kartki) {
          if (k.sciana !== sciana) continue
          const postep = 1 - (k.laduje - t) / k.lot
          if (postep <= 0) continue
          if (postep < 1) {
            // Łuk od cyfr do miejsca w stosie; kartka po drodze maleje i koziołkuje.
            const p = postep * (2 - postep)
            const [cx, cy] = naEkran(k.x, k.y, k.z)
            const sx = zx + k.skad[0] * zw
            const sy = zy + k.skad[1] * zh
            const lx = sx + (cx - sx) * p
            const ly = sy + (cy - sy) * p - Math.sin(p * Math.PI) * 140 * k.luk
            const duza = (1 + 1.6 * (1 - p)) * Math.min(postep * 6, 1)
            const [c, s] = [Math.cos(k.obrot * (1 - p)) * duza, Math.sin(k.obrot * (1 - p)) * duza]
            const rogi = ROGI.map(([u, v]): [number, number] => [
              lx + u * ps * c - v * pw * s,
              ly + u * ps * s + v * pw * c,
            ])
            czworokat(wLocie, rogi)
            if (k.wycinek) zLogo.push({ rogi, wycinek: k.wycinek })
            continue
          }
          const wychylona = k.dx !== 0 || k.dy !== 0 || k.dz !== 0
          // Boku po drugiej stronie bryły nie widać.
          if (sciana === "bok" && !wychylona && k.x > 0 === kamera.b > 0) continue
          const f = ((t - KONIEC) / FALA) * 1.35 - k.x / SZER
          const skok = f > 0 && f < 0.35 ? Math.sin((f / 0.35) * Math.PI) * 42 * k.wysoko ** 3 * k.luk : 0
          const [x, y, z] = [k.x + k.dx, k.y + k.dy - skok, k.z + k.dz]
          const blisko = wychylona ? 1 + Math.min(Math.hypot(k.dx, k.dy) / 90, 1) : 1
          const [c, s] = [Math.cos(k.kat) * blisko, Math.sin(k.kat) * blisko]
          // Kartki z logo stykają się bez odstępów, żeby obrazek był czytelny.
          const [hs, hw] = k.wycinek ? [rozmiarKartki.szer / 2 + 0.15, rozmiarKartki.wys / 2 + 0.15] : [ps, pw]
          const rogi = ROGI.map(([u, v]) => {
            if (sciana === "przod") return naEkran(x + u * hs * c - v * hw * s, y + u * hs * s + v * hw * c, z)
            if (sciana === "gora") return naEkran(x + u * ps * c - v * ps * s, y, z + u * ps * s + v * ps * c)
            return naEkran(x, y + u * ps * s + v * pw * c, z + u * ps * c - v * pw * s)
          })
          czworokat(k.niebieska ? niebieskie : lezace, rogi)
          if (k.wycinek && !k.niebieska) zLogo.push({ rogi, wycinek: k.wycinek })
        }
        ctx.fillStyle = KOLOR[sciana]
        ctx.fill(lezace)
      }
      ctx.fillStyle = "#1a5580"
      ctx.fill(niebieskie)
      ctx.fillStyle = "#fff"
      ctx.fill(wLocie)
      // Wycinki logo: trzy rogi kartki wyznaczają przekształcenie, które nakłada na nią obrazek.
      const [ws, hs] = [rozmiarKartki.szer * pikseli, rozmiarKartki.wys * pikseli]
      const m = gestosc * skala
      for (const { rogi, wycinek } of zLogo) {
        const [[ax, ay], [bx, by], , [dx, dy]] = rogi
        ctx.setTransform(
          (m * (bx - ax)) / ws,
          (m * (by - ay)) / ws,
          (m * (dx - ax)) / hs,
          (m * (dy - ay)) / hs,
          m * ax + gestosc * x0,
          m * ay + gestosc * y0,
        )
        ctx.drawImage(logo, wycinek[0], wycinek[1], ws, hs, 0, 0, ws, hs)
      }
    }

    /** Jeden krok ruchu wychylonych kartek i sceny. Zwraca, czy coś jeszcze się rusza. */
    const porusz = (dt: number) => {
      let ruch = false
      for (const k of kartki) {
        if (!k.dx && !k.dy && !k.dz && !k.vx && !k.vy && !k.vz) continue
        k.vx += (-SPREZYNA * k.dx - OPOR * k.vx) * dt
        k.vy += (-SPREZYNA * k.dy - OPOR * k.vy) * dt
        k.vz += (-SPREZYNA * k.dz - OPOR * k.vz) * dt
        k.vkat += (-SPREZYNA * k.kat - OPOR * k.vkat) * dt
        k.dx += k.vx * dt
        k.dy += k.vy * dt
        k.dz += k.vz * dt
        k.kat += k.vkat * dt
        if (Math.hypot(k.dx, k.dy, k.dz) < 0.3 && Math.hypot(k.vx, k.vy, k.vz) < 3) naMiejsce(k)
        else ruch = true
      }
      if (cel) {
        const krokObrotu = Math.min(dt * 6, 1)
        kamera.a += (cel.a - kamera.a) * krokObrotu
        kamera.b += (cel.b - kamera.b) * krokObrotu
        if (Math.hypot(cel.a - kamera.a, cel.b - kamera.b) < 0.1) {
          Object.assign(kamera, cel)
          cel = null
        } else ruch = true
      }
      if (kamera.opad || kamera.vopad) {
        kamera.vopad += (-420 * kamera.opad - 11 * kamera.vopad) * dt
        kamera.opad += kamera.vopad * dt
        if (Math.abs(kamera.opad) < 0.2 && Math.abs(kamera.vopad) < 3) kamera.opad = kamera.vopad = 0
        else ruch = true
      }
      return ruch
    }

    let poprzednio = 0
    let dziala = false
    let czas = 0
    /** Odpycha leżące kartki od punktu na ekranie (w jednostkach SVG); `sila` dostaje bliskość od 0 do 1. */
    const odepchnij = (
      [mx, my]: [number, number],
      zasieg: number,
      sila: (k: Kartka, bliskosc: number, wx: number, wy: number) => void,
    ) => {
      let trafione = false
      for (const k of kartki) {
        if (k.laduje > czas) continue
        const [ex, ey] = naEkran(k.x + k.dx, k.y + k.dy, k.z + k.dz)
        const d = Math.hypot(ex - mx, ey - my)
        if (d >= zasieg) continue
        trafione = true
        sila(k, 1 - d / zasieg, (ex - mx) / (d || 1), (ey - my) / (d || 1))
      }
      if (trafione) ruszaj()
    }
    /** Nowa instalacja: kartki wokół niej pryskają na niebiesko, a obok wyskakuje jej nazwa. */
    const blysk = (g: SVGGElement) => {
      g.dataset.pokaz = ""
      odepchnij(naEkran(Number(g.dataset.nowa), Number(g.dataset.y), 0), BLYSK, (k, b, wx, wy) => {
        k.vx += wx * 420 * b
        k.vy += wy * 420 * b - 260 * b
        k.vz += Math.random() * 900 * b
        k.vkat += (Math.random() - 0.5) * 60 * b
        k.niebieska = true
      })
    }
    /** Tąpnięcie: scena siada, a kartki podskakują tym wyżej, im wyżej leżą. */
    const tapnij = () => {
      el.dataset.final = ""
      kamera.vopad = 620
      for (const k of kartki) {
        const moc = k.wysoko ** 2 * (0.5 + Math.random())
        k.vy -= 620 * moc
        k.vx += (Math.random() - 0.5) * 260 * moc
        k.vz += (Math.random() - 0.3) * 420 * moc
        k.vkat += (Math.random() - 0.5) * 40 * moc
      }
    }
    let proba = { klatek: 0, suma: 0 }
    /** Gdy komputer nie nadąża, przechodzi na mniejszą liczbę większych kartek (i już przy niej zostaje). */
    const pilnujTempa = (dt: number) => {
      // Długa przerwa to uśpiona karta przeglądarki, a nie wolny komputer.
      if (dt > 1000 || poziom === POWIEKSZENIA.length - 1) return
      proba.klatek++
      proba.suma += dt
      if (proba.klatek < PROBA_KLATEK) return
      const srednio = proba.suma / proba.klatek
      proba = { klatek: 0, suma: 0 }
      if (srednio <= ZA_WOLNO) return
      poziom++
      el.dataset.poziom = String(poziom)
      uloz()
    }
    const krok = (teraz: number) => {
      start ??= teraz
      const t = (czas = teraz - start)
      if (t < KONIEC + FALA) {
        const e = lagodnie(Math.min(Math.max(t - ROZBIEG, 0) / CZAS, 1))
        rysuj(lagodnie(Math.min(t / ROZBIEG, 1)), e)
        if (!kamera.reczna) {
          kamera.a = OD_KATA.a + (DO_KATA.a - OD_KATA.a) * e
          kamera.b = OD_KATA.b + (DO_KATA.b - OD_KATA.b) * e
        }
        for (const g of nowe)
          if (t > ROZBIEG && e * SZER >= Number(g.dataset.nowa) && g.dataset.pokaz === undefined) blysk(g)
      }
      if (t >= KONIEC + FALA * 0.85 && el.dataset.final === undefined) tapnij()
      if (poprzednio) pilnujTempa(teraz - poprzednio)
      const ruch = porusz(Math.min((teraz - poprzednio) / 1000, 0.03))
      poprzednio = teraz
      rysujKartki(t)
      dziala = t < KONIEC + FALA || ruch
      if (dziala) klatka = requestAnimationFrame(krok)
      if (t >= KONIEC + FALA) setGra(false)
    }
    const ruszaj = () => {
      if (dziala) return
      dziala = true
      poprzednio = performance.now()
      klatka = requestAnimationFrame(krok)
    }

    const miejsce = (e: MouseEvent): [number, number] => {
      const ramka = scena.getBoundingClientRect()
      const skala = ramka.width / svg.viewBox.baseVal.width
      return [
        (e.clientX - ramka.left) / skala + svg.viewBox.baseVal.x,
        (e.clientY - ramka.top) / skala + svg.viewBox.baseVal.y,
      ]
    }
    let chwyt: { x: number; y: number; a: number; b: number; obraca: boolean } | null = null
    const chwyc = (e: PointerEvent) => {
      if (e.button !== 0) return
      chwyt = { x: e.clientX, y: e.clientY, a: kamera.a, b: kamera.b, obraca: false }
    }
    const przesun = (e: PointerEvent) => {
      if (chwyt && e.buttons & 1) {
        const [mx, my] = [e.clientX - chwyt.x, e.clientY - chwyt.y]
        if (!chwyt.obraca && Math.hypot(mx, my) < 6) return
        if (!chwyt.obraca) scena.setPointerCapture(e.pointerId)
        chwyt.obraca = kamera.reczna = true
        cel = null
        kamera.b = Math.min(Math.max(chwyt.b + mx * 0.35, -65), 65)
        kamera.a = Math.min(Math.max(chwyt.a - my * 0.25, -55), 0)
        ruszaj()
        return
      }
      if (e.pointerType !== "mouse") return
      const ped = (v: number) => Math.min(Math.max(v, -20), 20) * 4.5
      odepchnij(miejsce(e), PODMUCH, (k, b, wx, wy) => {
        k.vx += (wx * 45 + ped(e.movementX)) * b
        k.vy += (wy * 45 + ped(e.movementY)) * b - 12 * b
        k.vz += Math.random() * 80 * b
        k.vkat += (Math.random() - 0.5) * 7 * b
      })
    }
    const wybuch = (gdzie: [number, number]) =>
      odepchnij(gdzie, WYBUCH, (k, b, wx, wy) => {
        const moc = b * (900 + Math.random() * 900)
        k.vx += wx * moc
        k.vy += wy * moc - 500 * b
        k.vz += (Math.random() - 0.2) * 2600 * b
        k.vkat += (Math.random() - 0.5) * 90 * b
      })
    const klik = (e: MouseEvent) => {
      if (!chwyt?.obraca) wybuch(miejsce(e))
    }
    const wyczysc = () => {
      delete el.dataset.final
      for (const g of nowe) delete g.dataset.pokaz
    }
    const odNowa = () => {
      if (czas < KONIEC + FALA) return
      kartki.forEach(naMiejsce)
      wyczysc()
      kamera.reczna = false
      kamera.widok = 0
      cel = null
      start = null
      czas = 0
      setGra(true)
      ruszaj()
    }
    /** Od razu stan końcowy, bez ruchu. */
    const zatrzymaj = () => {
      cancelAnimationFrame(klatka)
      dziala = false
      kartki.forEach(naMiejsce)
      wyczysc()
      el.dataset.final = "bez-ruchu"
      if (!kamera.reczna) Object.assign(kamera, DO_KATA)
      kamera.opad = kamera.vopad = 0
      czas = KONIEC + FALA
      start = performance.now() - czas
      rysuj(1, 1)
      rysujKartki(czas)
      setGra(false)
    }
    akcje.current = {
      stopLubOdNowa: () => (czas < KONIEC + FALA ? zatrzymaj() : odNowa()),
      obroc: () => {
        kamera.reczna = true
        cel = WIDOKI[kamera.widok++ % WIDOKI.length]
        ruszaj()
      },
      rozsyp: () => wybuch(naEkran(SZER * 0.68, WYS * 0.6, 0)),
    }
    const rozmiar = new ResizeObserver(() => {
      if (!dziala) rysujKartki(czas)
    })
    pole.style.visibility = "hidden"
    rysuj(0, 0)
    el.dataset.gotowe = ""
    ruszaj()
    rozmiar.observe(el)
    scena.addEventListener("pointerdown", chwyc)
    scena.addEventListener("pointermove", przesun)
    scena.addEventListener("click", klik)
    liczba.addEventListener("click", odNowa)
    return () => {
      logo.onload = null
      cancelAnimationFrame(klatka)
      akcje.current = null
      rozmiar.disconnect()
      scena.removeEventListener("pointerdown", chwyc)
      scena.removeEventListener("pointermove", przesun)
      scena.removeEventListener("click", klik)
      liczba.removeEventListener("click", odNowa)
      pole.style.visibility = ""
      svg.style.transform = ""
      wyczysc()
    }
  }, [punkty])

  return (
    <div ref={ref} className="wykres-prac grid items-end gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <canvas aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[calc(50%-50vw+8px)] h-full w-[calc(100vw-16px)] max-w-none" />
      <div className="relative">
        {children}
        <p className="!mt-10">W tym momencie wszystkie nasze instalacje obsługują razem ponad</p>
        <div className="mt-3 flex flex-wrap items-baseline gap-x-4 font-[760]">
          <span className="sr-only">{zapis(ostatni.prace)}</span>
          <span
            aria-hidden="true"
            data-suma={ostatni.prace}
            className="inline-flex select-none text-[clamp(3.5rem,8.4vw,7rem)] leading-none"
          >
            {Array.from({ length: cyfry }, (_, i) => cyfry - 1 - i).map((rzad) => (
              <Fragment key={rzad}>
                {rzad % 3 === 2 && rzad < cyfry - 1 && <span className="w-[0.2em]" />}
                <span className="bebenek">
                  <span
                    data-rzad={rzad}
                    className="block will-change-transform"
                    style={{ transform: `translateY(${(-(Math.floor(ostatni.prace / 10 ** rzad) % 10) * 100) / 11}%)` }}
                  >
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((c, i) => (
                      <span key={i} className="block">
                        {/* Bez zera z przodu liczby. */}
                        {i === 0 && rzad === cyfry - 1 ? "\u00a0" : c}
                      </span>
                    ))}
                  </span>
                </span>
              </Fragment>
            ))}
          </span>
          <span className="text-4xl leading-none">prac</span>
        </div>
      </div>
      <figure className="relative w-full max-w-[640px] lg:justify-self-end">
        <div
          data-scena
          className="touch-pan-y select-none"
          onContextMenu={(e) => {
            if (!akcje.current) return
            e.preventDefault()
            const ramka = e.currentTarget.getBoundingClientRect()
            // Przy prawym brzegu menu otwiera się w lewo, żeby nie wyszło poza ekran.
            setMenu({ x: Math.min(e.clientX - ramka.left, ramka.width - 230), y: e.clientY - ramka.top })
          }}
        >
          <svg
            viewBox={`-10 ${GORA} ${SZER + 20} ${WYS + 60 - GORA}`}
            role="img"
            aria-label={`Prace w bazach BPP według roku wydania, narastająco: ${zapis(pierwszy.prace)} do ${pierwszy.rok} roku, ${zapis(ostatni.prace)} do ${ostatni.rok} roku. Działające instalacje: ${instalacje.map((s) => `${s.ile} od ${s.rok} roku (${s.doszly})`).join(", ")}. Open source od ${openSource} roku. Wsparcie AI od ${wsparcieAi} roku. Okresy ewaluacji: ${ewaluacje.map((o) => `${o.od}–${o.do}`).join(", ")}.`}
            className="block h-auto w-full overflow-visible fill-[var(--braz)]"
          >
            <defs>
              <clipPath id="odslona-wykresu">
                <rect data-odslona x="0" y={GORA} width={SZER} height={WYS + 40 - GORA} />
              </clipPath>
              <pattern id="kartki" width={KARTKA.szer} height={KARTKA.wys} patternUnits="userSpaceOnUse">
                <rect width={KARTKA.szer - KARTKA.odstep} height={KARTKA.wys - KARTKA.odstep} fill="#fff" />
              </pattern>
            </defs>
            <path data-pole d={`${linia}V${WYS}H0Z`} fill="url(#kartki)" />
            <g clipPath="url(#odslona-wykresu)">
              <path d={linia} fill="none" stroke="var(--braz)" strokeWidth="5" strokeLinejoin="round" />
              <path d={schodki} fill="none" stroke="var(--granat)" strokeWidth="5" strokeLinejoin="round" />
              {instalacje.slice(0, 3).map((s) => (
                <text key={s.rok} x={xStartu(s.rok) + 6} y={yInstalacji(s.ile) - 9} fontSize="20" fontWeight="700" className="ile-instalacji">
                  {s.ile}
                </text>
              ))}
              <text x={x(dzis.rok - 1) - 9} y={yInstalacji(dzis.ile) - 11} fontSize="20" fontWeight="700" textAnchor="end" className="ile-instalacji">
                {dzis.ile}
              </text>
              {kreski.map((k) => (
                <path
                  key={k.rok}
                  d={`M${x(k.rok)} ${k.y - 14}V${WYS}`}
                  stroke="var(--braz)"
                  strokeWidth="2.5"
                  strokeDasharray="7 6"
                />
              ))}
              {ewaluacje.map((o) => (
                <g key={o.od}>
                  <rect x={x(o.od - 1) + 1.5} y={WYS + 5} width={x(o.do) - x(o.od - 1) - 3} height="26" />
                  <text
                    x={(x(o.od - 1) + x(o.do)) / 2}
                    y={WYS + 24.5}
                    fontSize="18"
                    fontWeight="700"
                    textAnchor="middle"
                    fill="#fff"
                  >
                    {o.od}–{o.do % 100}
                  </text>
                </g>
              ))}
            </g>
            <path d={`M0 ${WYS}H${SZER}`} stroke="var(--braz)" strokeWidth="2" />
            {/* Poza odsłoną, bo stoją na lewo od swoich kresek i byłyby widoczne w kawałkach. */}
            {kreski.map((k) => (
              <text
                key={k.rok}
                data-od={x(k.rok)}
                x={x(k.rok) - 9}
                y={k.y}
                fontSize="20"
                fontWeight="700"
                textAnchor="end"
                className="transition-opacity duration-500"
              >
                {k.podpis}
              </text>
            ))}
            <text data-poczatek x="0" y={WYS + 53} fontSize="18" fontWeight="600">
              {pierwszy.rok}
            </text>
            <text data-rok x={SZER - POL_ROKU} y={WYS + 53} fontSize="18" fontWeight="600" textAnchor="middle">
              {ostatni.rok}
            </text>
            {instalacje.map((s) => {
              const [px, py] = [xStartu(s.rok), yInstalacji(s.ile)]
              const szer = s.doszly.length * 9.6 + 34
              const lewy = Math.min(Math.max(px - szer / 2, 0), SZER - szer)
              return (
                <g key={s.rok} data-nowa={px} data-y={py} aria-hidden="true" className="nowa-instalacja">
                  <circle cx={px} cy={py} r="60" fill="none" stroke="var(--granat)" strokeWidth="6" />
                  <g>
                    <rect x={lewy} y={py - 62} width={szer} height="30" fill="var(--granat)" />
                    <text x={lewy + szer / 2} y={py - 41} fontSize="18" fontWeight="700" textAnchor="middle" fill="#fff">
                      + {s.doszly}
                    </text>
                  </g>
                </g>
              )
            })}
          </svg>
        </div>
        <figcaption className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-[var(--braz)]">
          <span className="flex items-center gap-2">
            <span className="h-[5px] w-6 bg-[var(--braz)]" />
            Prace według roku wydania, narastająco
          </span>
          <span className="flex items-center gap-2">
            <span className="h-[5px] w-6 bg-[var(--granat)]" />
            Działające instalacje BPP
          </span>
          <span className="flex items-center gap-2">
            <span className="h-[15px] w-6 bg-[var(--braz)]" />
            Okresy ewaluacji
          </span>
          {/* Dla myszy i dotyku; z klawiatury ten sam wybór jest w menu wykresu. */}
          {gra && (
            <button
              type="button"
              tabIndex={-1}
              onClick={wybierz("stopLubOdNowa")}
              aria-label="Zatrzymaj animację wykresu"
              className="zatrzymaj-wykres"
            >
              <Pause className="h-4 w-4" />
            </button>
          )}
        </figcaption>
        <div
          role="group"
          aria-label="Animacja wykresu"
          data-otwarte={menu ? "" : undefined}
          style={menu ? { left: menu.x, top: menu.y } : undefined}
          className="sterowanie"
        >
          <button type="button" onClick={wybierz("stopLubOdNowa")}>
            {gra ? "Zatrzymaj animację" : "Odtwórz jeszcze raz"}
          </button>
          <button type="button" onClick={wybierz("obroc")}>
            Obróć wykres
          </button>
          <button type="button" onClick={wybierz("rozsyp")}>
            Rozsyp kartki
          </button>
        </div>
      </figure>
    </div>
  )
}
