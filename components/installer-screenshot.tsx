"use client"

import { useRef } from "react"
import Image from "next/image"
import { X } from "lucide-react"

const SIZES = "80vw"

type ScreenshotProps = {
  src: string
  alt: string
  /** What the picture shows, in the genitive: "Powiększ zrzut ekranu <subject>" */
  subject: string
  caption: string
  width: number
  height: number
}

/**
 * Invisible copies of a screenshot that sits in a tab nobody has opened yet. They are lazy,
 * so BackgroundImageLoader fetches them in advance.
 */
export function HiddenInstallerScreenshot({ src, width, height }: Pick<ScreenshotProps, "src" | "width" | "height">) {
  return (
    <div hidden>
      <Image src={src} alt="" width={width} height={height} sizes={SIZES} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" loading="lazy" />
    </div>
  )
}

/** A screenshot that opens enlarged in a dialog when clicked. */
export function InstallerScreenshot({ src, alt, subject, caption, width, height }: ScreenshotProps) {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <figure className="mx-auto mt-6 w-4/5">
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={`Powiększ zrzut ekranu ${subject}`}
        className="block w-full cursor-zoom-in overflow-hidden rounded-lg border shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={SIZES}
          className="h-auto w-full"
        />
      </button>
      <figcaption className="mt-2 text-center text-xs text-muted-foreground">
        {caption} Kliknij, aby powiększyć.
      </figcaption>
      <dialog
        ref={dialog}
        aria-label={`Powiększony zrzut ekranu ${subject}`}
        onClick={() => dialog.current?.close()}
        className="fixed inset-0 m-auto max-h-[95vh] max-w-[95vw] overflow-auto rounded-lg border bg-background p-0 backdrop:bg-black/80"
      >
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Zamknij powiększenie"
          className="fixed right-4 top-4 rounded-full bg-background p-2 text-foreground shadow-lg"
        >
          <X className="h-6 w-6" />
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="block max-h-[95vh] max-w-[95vw] cursor-zoom-out object-contain"
        />
      </dialog>
    </figure>
  )
}
