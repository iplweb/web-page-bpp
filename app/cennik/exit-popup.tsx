"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { createPortal } from "react-dom"
import { X } from "lucide-react"
import { BookingLink } from "@/components/booking-link"
import { Button } from "@/components/ui/button"

// Ignore the first seconds: the pointer often crosses the window edge right after opening the page.
const ARM_AFTER_MS = 5000

const STORAGE_KEY = "cennik-exit-popup"

// Accessing the storage throws a DOMException when the browser blocks site data;
// the pop-up is then limited to once per page view.
function wasShown() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) !== null
  } catch (error) {
    if (error instanceof DOMException) return false
    throw error
  }
}

function rememberShown() {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1")
  } catch (error) {
    if (!(error instanceof DOMException)) throw error
  }
}

/**
 * Pop-up shown once per session when the pointer leaves the window through the top edge,
 * towards the tab bar, the address bar or the close button. Browsers don't allow custom
 * content while a tab is actually being closed.
 */
export function ExitPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const shown = useRef(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const armedAt = Date.now() + ARM_AFTER_MS
    const show = () => {
      if (shown.current || Date.now() < armedAt || wasShown()) return
      // Don't cover the booking overlay.
      if (document.querySelector("dialog[open]")) return
      if (!dialogRef.current) return
      dialogRef.current.showModal()
      shown.current = true
      rememberShown()
    }
    const onMouseOut = (event: MouseEvent) => {
      // While a button is held the visitor is dragging the slider, not leaving.
      if (event.relatedTarget === null && event.clientY <= 0 && event.buttons === 0) show()
    }
    document.addEventListener("mouseout", onMouseOut)
    return () => document.removeEventListener("mouseout", onMouseOut)
  }, [])

  if (!mounted) return null

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby="exit-popup-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className="m-auto w-[min(36rem,92vw)] rounded-lg border border-amber-200 bg-amber-50 p-0 text-amber-900 shadow-2xl backdrop:bg-black/60"
    >
      <div className="relative p-4 text-center sm:p-8">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Zamknij"
          className="absolute right-3 top-3 rounded-full p-2 hover:bg-amber-100"
        >
          <X className="h-5 w-5" />
        </button>
        <h2 id="exit-popup-title" className="mb-4 px-8 text-lg font-bold text-balance sm:text-2xl">
          W naszych analizach optymalizacja slotów dawała przeciętnie 9%&nbsp;punktów więcej.
        </h2>
        <a
          href="/pliki/przyklad-metryki-jednostki-dane-fikcyjne.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="relative mx-auto mb-4 block h-44 max-w-sm overflow-hidden rounded-lg border border-amber-200 shadow-sm sm:h-56"
        >
          <Image
            src="/images/ewaluacja/raport-pdf-2.webp"
            alt="Strona przykładowego raportu dla kierownika jednostki"
            fill
            sizes="384px"
            className="object-cover object-top"
          />
        </a>
        <p className="mb-4 text-pretty">
          Raport: kto jest filarem jednostki, kogo wesprzeć i co zrobić dalej, z nazwiskami i zaleceniami. Prosto z BPP,
          dane i nazwiska przykładowe.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <a
              href="/pliki/przyklad-metryki-jednostki-dane-fikcyjne.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pobierz raport (PDF)
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <BookingLink>Umów rozmowę</BookingLink>
          </Button>
        </div>
      </div>
    </dialog>,
    document.body,
  )
}
