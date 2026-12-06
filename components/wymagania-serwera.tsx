"use client"

import { useState } from "react"
import Link from "next/link"
import { BAZA, OPCJE } from "@/lib/wymagania"

/** Wymagania serwera, które rosną z każdą włączoną usługą opcjonalną. */
export function WymaganiaSerwera({ zaznaczone = [] }: { zaznaczone?: string[] }) {
  const [wybrane, setWybrane] = useState<string[]>(zaznaczone)
  const dodatki = OPCJE.filter((o) => wybrane.includes(o.id))
  const ram = dodatki.reduce((s, o) => s + o.ram, 0)
  const dysk = dodatki.reduce((s, o) => s + o.dysk, 0)

  return (
    <div className="space-y-4">
      <div>
        <h4 className="font-semibold text-sm mb-2">Minimalne:</h4>
        <ul className="space-y-1 text-sm text-muted-foreground">
          <li>• {BAZA.ramMin + ram} GB RAM</li>
          <li>• {BAZA.dyskMin + dysk} GB przestrzeni dyskowej</li>
          <li>• Ubuntu GNU/Linux 64-bit</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-sm mb-2">Zalecane:</h4>
        <ul className="space-y-1 text-sm text-muted-foreground">
          <li>• {BAZA.ramZalecane + ram} GB RAM lub więcej</li>
          <li>• {BAZA.dyskZalecany + dysk} GB przestrzeni dyskowej</li>
          <li>
            • Celem osiągnięcia najlepszej wydajności, możliwe jest oddzielenie serwera bazodanowego i aplikacyjnego na
            dwie maszyny
          </li>
        </ul>
      </div>
      <fieldset className="rounded-md border p-3">
        <legend className="px-1 text-sm font-semibold">Funkcje dodatkowe</legend>
        {OPCJE.map((o) => (
          <label key={o.id} className="flex cursor-pointer items-start gap-2 text-sm">
            <input
              type="checkbox"
              className="mt-1 accent-[var(--primary)]"
              checked={wybrane.includes(o.id)}
              onChange={(e) =>
                setWybrane((prev) => (e.target.checked ? [...prev, o.id] : prev.filter((x) => x !== o.id)))
              }
            />
            <span>
              {o.href ? (
                <Link href={o.href} className="font-medium text-primary hover:underline">
                  {o.nazwa}
                </Link>
              ) : (
                <span className="font-medium">{o.nazwa}</span>
              )}{" "}
              <span className="text-muted-foreground">
                — {o.opis}: +{o.ram} GB RAM, +{o.dysk} GB dysku
              </span>
            </span>
          </label>
        ))}
      </fieldset>
    </div>
  )
}
