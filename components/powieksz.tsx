"use client"

import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { type ReactNode, useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Obraz = { src: string; alt: string; width: number; height: number }

const WEJSCIE = "cubic-bezier(0.2, 0.8, 0.2, 1)"

const bezRuchu = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** Wszystkie powiększane zrzuty na stronie, w kolejności; po nich chodzą strzałki. */
const przyciski = () => [...document.querySelectorAll<HTMLButtonElement>("button[data-powieksz]")]

const obrazPrzycisku = (przycisk: HTMLButtonElement) => JSON.parse(przycisk.dataset.powieksz ?? "") as Obraz

/** Przekształcenie, które kładzie okno dokładnie na miniaturze. */
function naMiniaturze(okno: HTMLElement, przycisk: HTMLElement | undefined) {
  const cel = okno.getBoundingClientRect()
  const m = przycisk?.querySelector("img")?.getBoundingClientRect()
  if (!m || m.width === 0 || m.bottom < 0 || m.top > window.innerHeight) return "scale(0.92)"
  return `translate(${m.left - cel.left}px, ${m.top - cel.top}px) scale(${m.width / cel.width})`
}

/**
 * Zrzut ekranu, który po kliknięciu wyrasta z miniatury do okna w skali 1:1.
 * Strzałki (także na klawiaturze) prowadzą po wszystkich zrzutach strony, a większy
 * od okna obraz przesuwa się przewijaniem albo przeciąganiem. `children`: miniatura.
 */
export function Powieksz({ src, alt, width, height, className, children }: Obraz & { className?: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const okno = useRef<HTMLDivElement>(null)
  const pole = useRef<HTMLDivElement>(null)
  const chwyt = useRef<{ x: number; y: number; left: number; top: number } | null>(null)
  const zajete = useRef(false)
  // null: zamknięte. Pełny plik pobieramy dopiero przy otwarciu.
  const [stan, setStan] = useState<{ numer: number; ile: number; obraz: Obraz; skala: number } | null>(null)
  const otwarte = stan !== null

  const pokaz = (numer: number) => {
    const lista = przyciski()
    // Skala 1:1 liczona w pikselach ekranu, najwyżej dwukrotnie gęstszych.
    const skala = Math.min(2, Math.max(1, window.devicePixelRatio))
    setStan({ numer, ile: lista.length, obraz: obrazPrzycisku(lista[numer]), skala })
    // Sąsiednie zrzuty pobieramy z wyprzedzeniem, żeby strzałka działała od razu.
    for (const obok of [numer - 1, numer + 1]) {
      if (lista[obok]) new Image().src = obrazPrzycisku(lista[obok]).src
    }
  }

  useEffect(() => {
    if (!otwarte || !dialog.current || !okno.current) return
    dialog.current.showModal()
    if (bezRuchu()) return
    okno.current.animate(
      [{ transform: naMiniaturze(okno.current, przyciski()[stan.numer]), opacity: 0.4 }, { transform: "none", opacity: 1 }],
      { duration: 380, easing: WEJSCIE },
    )
    // Tylko przy otwarciu; zmianę zrzutu animuje `idz`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otwarte])

  const zamknij = async () => {
    if (!stan || zajete.current) return
    if (okno.current && !bezRuchu()) {
      zajete.current = true
      dialog.current?.classList.add("znika")
      const koniec = { transform: naMiniaturze(okno.current, przyciski()[stan.numer]), opacity: 0 }
      await okno.current.animate([{ transform: "none", opacity: 1 }, koniec], { duration: 240, easing: "ease-in", fill: "forwards" }).finished
      dialog.current?.classList.remove("znika")
      zajete.current = false
    }
    dialog.current?.close()
    setStan(null)
  }

  const idz = async (krok: 1 | -1) => {
    if (!stan || zajete.current || !pole.current) return
    const numer = (stan.numer + krok + stan.ile) % stan.ile
    const ruch = !bezRuchu()
    zajete.current = true
    if (ruch) {
      await pole.current.animate([{ transform: "none", opacity: 1 }, { transform: `translateX(${-krok * 45}%)`, opacity: 0 }], {
        duration: 170,
        easing: "ease-in",
      }).finished
    }
    pokaz(numer)
    pole.current.scrollTo(0, 0)
    if (ruch) {
      pole.current.animate([{ transform: `translateX(${krok * 45}%)`, opacity: 0 }, { transform: "none", opacity: 1 }], {
        duration: 340,
        easing: WEJSCIE,
      })
    }
    zajete.current = false
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Powiększ: ${alt}`}
        data-powieksz={JSON.stringify({ src, alt, width, height })}
        onClick={(event) => pokaz(przyciski().indexOf(event.currentTarget))}
        className={cn("block w-full cursor-zoom-in text-left", className)}
      >
        {children}
      </button>
      {stan && (
        <dialog
          ref={dialog}
          aria-label="Powiększone zrzuty ekranu"
          className="powiekszenie"
          onCancel={(event) => {
            event.preventDefault()
            zamknij()
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) zamknij()
          }}
          onKeyDown={(event) => {
            if (stan.ile < 2 || (event.key !== "ArrowRight" && event.key !== "ArrowLeft")) return
            event.preventDefault()
            idz(event.key === "ArrowRight" ? 1 : -1)
          }}
        >
          <div ref={okno} className="powiekszenie-okno">
            <div className="flex shrink-0 items-center gap-5 bg-foreground py-1.5 pl-5 pr-1.5 text-white">
              <p aria-live="polite" className="min-w-0 max-w-none flex-1 truncate text-sm font-semibold">
                {stan.obraz.alt}
              </p>
              {stan.ile > 1 && (
                <p className="shrink-0 text-sm tabular-nums">
                  {stan.numer + 1} z {stan.ile}
                </p>
              )}
              <button
                type="button"
                onClick={zamknij}
                className="flex min-h-11 shrink-0 items-center gap-2 px-4 font-semibold hover:bg-white hover:text-foreground focus-visible:outline-white"
              >
                Zamknij
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
            <div className="flex min-h-0 overflow-hidden bg-white">
              <div
                ref={pole}
                tabIndex={0}
                role="group"
                aria-label="Zrzut w pełnym rozmiarze"
                className="min-w-0 cursor-grab touch-auto overflow-auto overscroll-contain active:cursor-grabbing"
                onPointerDown={(event) => {
                  const p = event.currentTarget
                  // Paski przewijania i dotyk zostają przeglądarce.
                  if (event.pointerType !== "mouse" || event.button !== 0 || event.target === p) return
                  chwyt.current = { x: event.clientX, y: event.clientY, left: p.scrollLeft, top: p.scrollTop }
                  p.setPointerCapture(event.pointerId)
                }}
                onPointerMove={(event) => {
                  const c = chwyt.current
                  if (c) event.currentTarget.scrollTo(c.left + c.x - event.clientX, c.top + c.y - event.clientY)
                }}
                onPointerUp={() => (chwyt.current = null)}
                onPointerCancel={() => (chwyt.current = null)}
              >
                {/* Oryginalny plik, bez przeskalowania przez next/image. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={stan.obraz.src}
                  src={stan.obraz.src}
                  alt={stan.obraz.alt}
                  draggable={false}
                  style={{ width: stan.obraz.width / stan.skala, height: stan.obraz.height / stan.skala }}
                  className="block max-w-none select-none"
                />
              </div>
            </div>
          </div>
          {stan.ile > 1 && (
            <>
              <button type="button" aria-label="Poprzedni zrzut" onClick={() => idz(-1)} className="powiekszenie-strzalka left-0">
                <ChevronLeft aria-hidden="true" className="h-9 w-9" />
              </button>
              <button type="button" aria-label="Następny zrzut" onClick={() => idz(1)} className="powiekszenie-strzalka right-0">
                <ChevronRight aria-hidden="true" className="h-9 w-9" />
              </button>
            </>
          )}
        </dialog>
      )}
    </>
  )
}
