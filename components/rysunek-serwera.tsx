import type { ReactNode } from "react"

function Wiersz({ nazwa, wartosc, dopisek, children }: { nazwa: string; wartosc: string; dopisek?: string; children: ReactNode }) {
  return (
    <div className="grid items-center gap-x-8 gap-y-4 border-t border-[var(--input)] py-7 first:border-t-0 sm:grid-cols-[210px_1fr]">
      <div aria-hidden="true">{children}</div>
      <div>
        <p className="font-semibold">{nazwa}</p>
        <p className="text-4xl font-[760] leading-tight [font-stretch:88%]">{wartosc}</p>
        {dopisek && <p className="mt-1">{dopisek}</p>}
      </div>
    </div>
  )
}

const BRAZ = "var(--braz)"
const POMARANCZ = "var(--pomarancz)"

function Procesor({ rdzenie }: { rdzenie: number }) {
  const kolumny = rdzenie / 2
  const w = kolumny * 34 + 14
  const nozki = Array.from({ length: Math.floor(w / 17) }, (_, i) => 24 + i * 17)
  return (
    <svg viewBox={`0 0 ${w + 40} 122`} className="h-[122px] max-w-full">
      {nozki.map((x) => (
        <path key={x} d={`M${x + 4} 0v122`} stroke={BRAZ} strokeWidth="5" />
      ))}
      <path d={`M0 42h${w + 40}M0 61h${w + 40}M0 80h${w + 40}`} stroke={BRAZ} strokeWidth="5" />
      <rect x="20" y="20" width={w} height="82" fill={BRAZ} />
      {Array.from({ length: rdzenie }, (_, i) => (
        <rect key={i} x={30 + (i % kolumny) * 34} y={30 + Math.floor(i / kolumny) * 33} width="28" height="28" fill={POMARANCZ} />
      ))}
    </svg>
  )
}

/** Jeden słupek = 1 GB; pamięć dla funkcji dodatkowych w kolorze linków. */
function Pamiec({ gb, dodatkowe }: { gb: number; dodatkowe: number }) {
  return (
    <svg viewBox="0 0 210 74" className="w-[210px] max-w-full">
      <path d="M0 4h210v52h-6v14H112V56h-10v14H6V56H0z" fill={BRAZ} />
      {Array.from({ length: gb }, (_, i) => (
        <rect key={i} x={8 + i * (196 / gb)} y="14" width={196 / gb - 3} height="32" fill={i >= gb - dodatkowe ? "#fff" : POMARANCZ} />
      ))}
    </svg>
  )
}

/** Wypełnienie pokazuje, ile dysku zajmują dane, a ile jest zapasu. */
function Dysk({ gb, zajete }: { gb: number; zajete: number }) {
  return (
    <svg viewBox="0 0 210 74" className="w-[210px] max-w-full">
      <rect width="210" height="74" fill={BRAZ} />
      <rect x="10" y="12" width="190" height="34" fill="#fff" />
      <rect x="10" y="12" width={190 * Math.min(1, zajete / gb)} height="34" fill={POMARANCZ} />
      <circle cx="18" cy="60" r="5" fill={POMARANCZ} />
      <circle cx="34" cy="60" r="5" fill="#fff" />
    </svg>
  )
}

export function RysunekSerwera(props: {
  rdzenie: number
  passmark: string
  ram: number
  ramDodatki: number
  dysk: number
  zajete: number
  zapas: string
  plus?: boolean
}) {
  const { rdzenie, passmark, ram, ramDodatki, dysk, zajete, zapas, plus } = props
  return (
    <div className="bg-secondary px-6 sm:px-9">
      <Wiersz nazwa="Procesor" wartosc={`${rdzenie} ${rdzenie < 5 ? "rdzenie" : "rdzeni"}`} dopisek={`vCPU, PassMark CPU Mark co najmniej ${passmark} pkt`}>
        <Procesor rdzenie={rdzenie} />
      </Wiersz>
      <Wiersz
        nazwa="Pamięć RAM"
        wartosc={`${ram} GB${plus ? " lub więcej" : ""}`}
        dopisek={ramDodatki ? `w tym ${ramDodatki} GB na odczyt plików PDF (białe pola)` : undefined}
      >
        <Pamiec gb={ram} dodatkowe={ramDodatki} />
      </Wiersz>
      <Wiersz nazwa="Dysk" wartosc={`${dysk} GB`} dopisek={zapas}>
        <Dysk gb={dysk} zajete={zajete} />
      </Wiersz>
    </div>
  )
}
