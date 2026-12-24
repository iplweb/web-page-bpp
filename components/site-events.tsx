"use client"

import { useEffect } from "react"
import { track } from "@vercel/analytics"

// Shared between iplweb websites (web-page-bpp, web-page-iplweb, web-page-dspace,
// web-page-ai) — keep the copies identical.
//
// Custom events for Vercel Web Analytics. Never send what a visitor typed or chose
// (names, e-mails, addresses, prices, answers): only that a button or tool was used.
// In particular never send a mailto: href, it holds the whole message.
//
// One listener on the document covers every page:
// - links: booking, e-mail, phone, file downloads, GitHub,
// - data-event="Name" on any button or link: a click sends "Name",
// - data-event-used="Name" on a container (calculator, form): the first use sends "Name".

const BOOKING_HOSTS = ["spotkanie.iplweb.pl", "meeting.iplweb.pl"]
const FILES = /\.(pdf|zip|exe|ova|msi|docx?|xlsx?|odt|txt)$/i

type Details = Record<string, string | number>

/** Sends an event together with the page it happened on (path only, no query). */
export function trackEvent(name: string, details: Details = {}) {
  track(name, { strona: window.location.pathname, ...details })
}

const sent = new Set<string>()

/** Like trackEvent, but at most once per page load. */
export function trackOnce(name: string, details: Details = {}) {
  const key = JSON.stringify([name, details])
  if (sent.has(key)) return
  sent.add(key)
  trackEvent(name, details)
}

function trackLink(link: HTMLAnchorElement) {
  if (link.protocol === "mailto:") return trackEvent("E-mail")
  if (link.protocol === "tel:") return trackEvent("Telefon")
  if (BOOKING_HOSTS.includes(link.hostname)) return trackEvent("Umów rozmowę")
  if (FILES.test(link.pathname)) return trackEvent("Pobranie pliku", { plik: link.pathname.split("/").pop() ?? "" })
  if (link.hostname === "github.com")
    trackEvent("GitHub", { repozytorium: link.pathname.split("/").slice(1, 3).join("/") })
}

function onClick(event: MouseEvent) {
  // auxclick also fires for the right button; only the middle one opens a link.
  if (event.button > 1 || !(event.target instanceof Element)) return
  const named = event.target.closest<HTMLElement>("[data-event]")
  if (named?.dataset.event) return trackEvent(named.dataset.event)
  const link = event.target.closest<HTMLAnchorElement>("a[href]")
  if (link) return trackLink(link)
  if (event.target.closest("button")) onUse(event)
}

function onUse(event: Event) {
  if (!(event.target instanceof Element)) return
  const tool = event.target.closest<HTMLElement>("[data-event-used]")
  if (tool?.dataset.eventUsed) trackOnce(tool.dataset.eventUsed)
}

export function SiteEvents() {
  useEffect(() => {
    // Capture phase: also works when a handler stops the event (booking dialog).
    document.addEventListener("click", onClick, true)
    document.addEventListener("auxclick", onClick, true)
    document.addEventListener("input", onUse, true)
    return () => {
      document.removeEventListener("click", onClick, true)
      document.removeEventListener("auxclick", onClick, true)
      document.removeEventListener("input", onUse, true)
    }
  }, [])
  return null
}
