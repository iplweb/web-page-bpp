"use client"

import * as React from "react"
import { X } from "lucide-react"

// Short, stable link (302 on dev.iplweb.pl, see iplweb.pl-site) — used when the
// overlay can't open: no JS, middle/ctrl-click, "copy link".
export const BOOKING_URL = "https://spotkanie.iplweb.pl"

// Google Calendar appointment schedule; `gv=true` is the embeddable view that
// Google's own scheduling-button script loads in its popup.
const BOOKING_EMBED_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1C5MpVhWcN1EdJDzNyTKjIhCoOHMdnZlGfqXUQ4fXUYmi1Gs0W4cwqdiml8uOiY9WFJS-mBgtL?gv=true"

type BookingLinkProps = Omit<React.ComponentPropsWithRef<"a">, "href">

/**
 * Link that opens the Google Calendar booking page in an in-page overlay.
 * Works with `<Button asChild>` (Slot passes className/children through).
 */
export function BookingLink({ onClick, children, ...props }: BookingLinkProps) {
  const dialogRef = React.useRef<HTMLDialogElement>(null)
  const [loaded, setLoaded] = React.useState(false)

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented) return
    // Let the browser handle "open in new tab/window" gestures.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    setLoaded(true)
    dialogRef.current?.showModal()
  }

  return (
    <>
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={handleClick} {...props}>
        {children}
      </a>
      <dialog
        ref={dialogRef}
        aria-label="Umów spotkanie"
        onClick={(event) => {
          // Click on the backdrop (the dialog element itself) closes it.
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="m-auto h-[90vh] w-[min(960px,95vw)] max-h-none max-w-none overflow-hidden rounded-lg bg-background p-0 text-foreground shadow-2xl backdrop:bg-black/60"
      >
        <div className="relative h-full w-full">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Zamknij"
            className="absolute right-2 top-2 z-10 rounded-full bg-background/90 p-2 shadow hover:bg-muted"
          >
            <X className="h-5 w-5" />
          </button>
          {loaded && (
            <iframe
              src={BOOKING_EMBED_URL}
              title="Rezerwacja spotkania — Kalendarz Google"
              className="h-full w-full border-0 bg-white"
            />
          )}
        </div>
      </dialog>
    </>
  )
}
