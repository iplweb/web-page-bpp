"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { Loader2, X } from "lucide-react"

// Shared between iplweb websites (web-page-bpp, web-page-iplweb, web-page-dspace,
// web-page-ai) — keep the copies identical.

// Short, stable links (302 on dev.iplweb.pl, see iplweb.pl-site) — used when the
// overlay can't open: no JS, middle/ctrl-click, "copy link". "spotkanie" only
// means "meeting" in Polish, so every other language gets the English one.
export const BOOKING_URL = "https://spotkanie.iplweb.pl"
export const BOOKING_URL_EN = "https://meeting.iplweb.pl"

/** Short booking link for a page language (Google `hl` code); no language = Polish. */
export const bookingUrl = (language?: string) =>
  !language || language.toLowerCase().startsWith("pl") ? BOOKING_URL : BOOKING_URL_EN

// Google Calendar appointment schedule; `gv=true` is the embeddable view that
// Google's own scheduling-button script loads in its popup.
const BOOKING_EMBED_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1C5MpVhWcN1EdJDzNyTKjIhCoOHMdnZlGfqXUQ4fXUYmi1Gs0W4cwqdiml8uOiY9WFJS-mBgtL?gv=true"

// `language`: language of the Google page (its `hl` parameter); without it Google follows the browser.
type BookingLabels = { title?: string; close?: string; language?: string }

/** Overlay with the Google booking page. Returns [open, dialogElement]. */
export function useBookingDialog({ title = "Umów spotkanie", close = "Zamknij", language }: BookingLabels = {}) {
  const dialogRef = React.useRef<HTMLDialogElement>(null)
  const [loaded, setLoaded] = React.useState(false)
  const [ready, setReady] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  const open = React.useCallback(() => {
    // Drop focus/hover styling from the clicked trigger so it can't show through.
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
    setLoaded(true)
    dialogRef.current?.showModal()
  }, [])

  // Rendered into <body> via a portal: the trigger often sits inside animated
  // containers (e.g. `.animate-stagger > *`), whose styles would otherwise apply
  // to the dialog itself and replay on every open.
  const dialog = mounted && createPortal(
    <dialog
      ref={dialogRef}
      aria-label={title}
      onClick={(event) => {
        event.stopPropagation()
        // Click on the backdrop (the dialog element itself) closes it.
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className="m-auto h-[90vh] w-[min(1140px,96vw)] max-h-none max-w-none overflow-hidden rounded-lg bg-white p-0 text-black shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div className="relative h-full w-full">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label={close}
          className="absolute right-2 top-2 z-10 rounded-full bg-white/90 p-2 text-black shadow hover:bg-neutral-200"
        >
          <X className="h-5 w-5" />
        </button>
        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center text-neutral-400">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        )}
        {loaded && (
          <iframe
            src={language ? `${BOOKING_EMBED_URL}&hl=${language}` : BOOKING_EMBED_URL}
            title={title}
            onLoad={(event) => {
              // Firefox: Google's page lays out wrongly on its first load (a stray
              // "Umów spotkanie" button stays visible) until the iframe is laid out
              // again — which closing and reopening the dialog did by hand. Force
              // that re-layout once, while the iframe is still hidden.
              const frame = event.currentTarget
              window.setTimeout(() => {
                frame.style.display = "none"
                void frame.offsetHeight
                frame.style.display = ""
                setReady(true)
              }, 300)
            }}
            className={`h-full w-full border-0 bg-white ${ready ? "visible" : "invisible"}`}
          />
        )}
      </div>
    </dialog>,
    document.body,
  )

  return [open, dialog] as const
}

/** Plain left-click opens the overlay; new-tab gestures and no-JS follow bookingUrl(). */
export function isPlainClick(event: React.MouseEvent) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}

type BookingLinkProps = Omit<React.ComponentPropsWithRef<"a">, "href"> & { labels?: BookingLabels }

/** Link that opens the Google booking page in an overlay. Works with `<Button asChild>`. */
export function BookingLink({ onClick, children, labels, ...props }: BookingLinkProps) {
  const [open, dialog] = useBookingDialog(labels)

  return (
    <>
      <a
        href={bookingUrl(labels?.language)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => {
          onClick?.(event)
          if (event.defaultPrevented || !isPlainClick(event)) return
          event.preventDefault()
          open()
        }}
        {...props}
      >
        {children}
      </a>
      {dialog}
    </>
  )
}
