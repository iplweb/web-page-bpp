"use client"

import { X } from "lucide-react"
import { type ReactNode, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Zrzut ekranu, który po kliknięciu otwiera się w oknie w skali 1:1 (piksel w piksel).
 * Większy od okna przewija się w nim w obie strony. `children`: pomniejszony obraz na stronie.
 */
export function Powieksz({
  src,
  alt,
  width,
  height,
  className,
  children,
}: {
  src: string
  alt: string
  width: number
  height: number
  className?: string
  children: ReactNode
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  // Pełny plik pobieramy dopiero przy pierwszym otwarciu.
  const [otwarty, setOtwarty] = useState(false)

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Powiększ: ${alt}`}
        onClick={() => {
          setOtwarty(true)
          dialog.current?.showModal()
        }}
        className={cn("block w-full cursor-zoom-in text-left", className)}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="powiekszenie"
      >
        <div className="flex shrink-0 items-center justify-between gap-6 bg-foreground py-1.5 pl-5 pr-1.5 text-white">
          <p className="truncate text-sm font-semibold">{alt}</p>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="flex min-h-11 shrink-0 items-center gap-2 px-4 font-semibold hover:bg-white hover:text-foreground focus-visible:outline-white"
          >
            Zamknij
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
        <div tabIndex={0} role="group" aria-label="Zrzut w pełnym rozmiarze" className="min-h-0 overflow-auto overscroll-contain bg-white">
          {otwarty && (
            // Skala 1:1: oryginalny plik, bez przeskalowania przez next/image.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={alt} width={width} height={height} style={{ width, height }} className="block max-w-none" />
          )}
        </div>
      </dialog>
    </>
  )
}
