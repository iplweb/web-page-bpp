"use client"

import { useEffect } from "react"

const STUCK_AFTER_MS = 15000

/** Start a lazy image now and wait until it has loaded, failed or got stuck. */
function load(image: HTMLImageElement) {
  return new Promise<void>((resolve) => {
    const timeout = window.setTimeout(done, STUCK_AFTER_MS)
    function done() {
      window.clearTimeout(timeout)
      image.removeEventListener("load", done)
      image.removeEventListener("error", done)
      resolve()
    }
    image.addEventListener("load", done)
    image.addEventListener("error", done)
    image.loading = "eager"
    if (image.complete) done()
  })
}

/**
 * Loads all lazy images of the current page in the background, one after another, once the
 * page itself has loaded. Images that scroll into view first still load right away, because
 * they stay lazy until their turn. Visitors who asked the browser to save data are left alone.
 */
export function BackgroundImageLoader() {
  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } }
    if (connection?.saveData) return

    let running = false
    let stopped = false
    const run = async () => {
      if (running) return
      running = true
      let image: HTMLImageElement | null
      while (!stopped && (image = document.querySelector<HTMLImageElement>('img[loading="lazy"]'))) {
        await load(image)
      }
      running = false
    }

    // Moving to another page, a tab or a dialog brings new images.
    const observer = new MutationObserver(() => void run())
    const start = () => {
      observer.observe(document.body, { childList: true, subtree: true })
      void run()
    }
    if (document.readyState === "complete") start()
    else window.addEventListener("load", start)

    return () => {
      stopped = true
      observer.disconnect()
      window.removeEventListener("load", start)
    }
  }, [])

  return null
}
