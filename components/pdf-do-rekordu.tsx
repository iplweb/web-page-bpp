"use client"

import Image from "next/image"
import { useState } from "react"

// Położenie pól na obrazku strony (w % szerokości i wysokości).
const POLA = [
  { id: "tytul", nazwa: "Tytuł", wartosc: "Wpływ długości podjazdu na kondycję koni tatarskich", ramka: [19, 16.2, 62, 9.6] },
  { id: "autorzy", nazwa: "Autorzy", wartosc: "Aleksandra Billewicz, Andrzej Kmicic, Helena Kurcewicz", ramka: [23.8, 26.4, 52.6, 4.4] },
  { id: "afiliacje", nazwa: "Afiliacje", wartosc: "Knights Academy, Kiejdany: trzy katedry", ramka: [21.4, 31, 59.8, 8.4] },
  { id: "rok", nazwa: "Rok", wartosc: "2026", ramka: [9.4, 10.4, 26.4, 3.4] },
  { id: "streszczenie", nazwa: "Streszczenie", wartosc: "Badano wpływ długości podjazdu na kondycję koni…", ramka: [13.6, 45, 73, 8.6] },
  { id: "slowa", nazwa: "Słowa kluczowe", wartosc: "konie tatarskie, podjazd, kondycja, żywienie koni", ramka: [13.6, 54.2, 46, 3.6] },
] as const

/** Strona artykułu obok danych, które BPP z niej odczytuje; wskazane pole świeci się po obu stronach. */
export function PdfDoRekordu() {
  const [pole, setPole] = useState<string>("tytul")
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
      <div className="relative border border-[var(--input)]">
        <Image
          src="/images/odczyt-pdf/plik.webp"
          alt="Pierwsza strona przykładowego artykułu w PDF: tytuł, trzech autorów z afiliacjami, streszczenie i słowa kluczowe"
          width={1075}
          height={1021}
          sizes="(max-width: 1024px) 100vw, 580px"
          className="h-auto w-full"
        />
        {POLA.map(({ id, ramka: [left, top, width, height] }) => (
          <span
            key={id}
            aria-hidden="true"
            onPointerEnter={() => setPole(id)}
            className={`absolute mix-blend-multiply ${pole === id ? "bg-[var(--pomarancz)]" : "bg-[var(--brzoskwinia)]"}`}
            style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
          />
        ))}
      </div>
      <div>
        <h3 className="mb-3">BPP odczytał</h3>
        <ul className="border-t border-[var(--input)]">
          {POLA.map((p) => (
            <li key={p.id} className="!max-w-none border-b border-[var(--input)]">
              <button
                type="button"
                aria-pressed={pole === p.id}
                onClick={() => setPole(p.id)}
                onFocus={() => setPole(p.id)}
                onPointerEnter={() => setPole(p.id)}
                className="grid w-full gap-x-6 px-4 py-3 text-left aria-pressed:bg-[var(--pomarancz)] sm:grid-cols-[8.5rem_1fr]"
              >
                <span className="font-bold">{p.nazwa}</span>
                <span>{p.wartosc}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-5">
          W tym pliku nie ma numeru DOI, więc wszystko pochodzi z samej strony. Gdy DOI jest, brakujące dane uzupełnią
          Crossref i PBN.
        </p>
      </div>
    </div>
  )
}
