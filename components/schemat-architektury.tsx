// Schemat architektury BPP — bez nazw narzędzi, tylko role usług.

const W = 190
const COL = [20, 240, 460, 680]

type Box = { x: number; y: number; h: number; title: string; sub?: string; stack?: boolean }

const boxes: Box[] = [
  { x: COL[0], y: 40, h: 70, title: "Użytkownicy", sub: "przeglądarka, telefon" },
  { x: COL[1], y: 40, h: 70, title: "Serwer WWW", sub: "szyfrowanie i zapora" },
  { x: COL[2], y: 40, h: 70, title: "Serwery aplikacji", sub: "strony, logowanie, API", stack: true },
  { x: COL[3], y: 40, h: 70, title: "Serwer bazodanowy", sub: "dane i ich historia" },
  { x: COL[2], y: 180, h: 60, title: "Pamięć podręczna", sub: "szybkie strony publiczne" },
  { x: COL[3], y: 180, h: 60, title: "Kopie zapasowe", sub: "co noc, także poza serwerem" },
  { x: COL[0], y: 310, h: 70, title: "Powiadomienia", sub: "postęp prac na żywo" },
  { x: COL[1], y: 310, h: 70, title: "Kolejka zadań", sub: "importy, eksporty, raporty" },
  { x: COL[2], y: 310, h: 70, title: "Serwery zadań", sub: "praca w tle", stack: true },
  { x: COL[3], y: 310, h: 70, title: "Systemy zewnętrzne", sub: "PBN, POL-on, CrossRef…" },
]

function BoxView({ b }: { b: Box }) {
  const cx = b.x + W / 2
  return (
    <g>
      {b.stack && (
        <>
          <rect x={b.x + 12} y={b.y - 12} width={W} height={b.h} rx={10} className="fill-card stroke-primary/40" strokeWidth={1.5} />
          <rect x={b.x + 6} y={b.y - 6} width={W} height={b.h} rx={10} className="fill-card stroke-primary/60" strokeWidth={1.5} />
        </>
      )}
      <rect x={b.x} y={b.y} width={W} height={b.h} rx={10} className="fill-card stroke-primary" strokeWidth={2} />
      <text x={cx} y={b.y + (b.sub ? b.h / 2 - 4 : b.h / 2 + 5)} textAnchor="middle" className="fill-foreground" fontSize={15} fontWeight={600}>
        {b.title}
      </text>
      {b.sub && (
        <text x={cx} y={b.y + b.h / 2 + 16} textAnchor="middle" className="fill-muted-foreground" fontSize={12}>
          {b.sub}
        </text>
      )}
    </g>
  )
}

export function SchematArchitektury() {
  const line = "stroke-primary/70"
  return (
    <div className="overflow-x-auto">
    <svg
      viewBox="0 0 890 510"
      role="img"
      aria-labelledby="schemat-tytul"
      className="h-auto w-full min-w-[680px]"
    >
      <title id="schemat-tytul">
        Schemat architektury BPP: użytkownicy łączą się przez serwer WWW z serwerami aplikacji, które korzystają z
        serwera bazodanowego i pamięci podręcznej; długie prace trafiają do kolejki zadań i serwerów zadań w tle, które
        wymieniają dane z systemami zewnętrznymi i wysyłają powiadomienia do użytkowników; kopie zapasowe i monitoring
        obejmują całość.
      </title>
      <defs>
        <marker id="grot" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="fill-primary/70" />
        </marker>
      </defs>

      <g className={line} strokeWidth={2} fill="none" markerEnd="url(#grot)">
        {/* górny rząd */}
        <path d={`M${COL[0] + W} 75 H${COL[1] - 4}`} />
        <path d={`M${COL[1] + W} 75 H${COL[2] - 4}`} />
        <path d={`M${COL[2] + W + 18} 75 H${COL[3] - 4}`} markerStart="url(#grot)" />
        {/* pamięć podręczna, kopie */}
        <path d={`M${COL[2] + W / 2} 112 V176`} />
        <path d={`M${COL[3] + W / 2} 112 V176`} />
        {/* do kolejki, do serwerów zadań, na zewnątrz */}
        <path d={`M${COL[2] + 30} 112 L${COL[1] + W / 2 + 40} 306`} />
        <path d={`M${COL[1] + W} 345 H${COL[2] - 4}`} />
        <path d={`M${COL[2] + W + 18} 345 H${COL[3] - 4}`} markerStart="url(#grot)" />
        {/* serwery zadań korzystają z bazy */}
        <path d={`M${COL[2] + W + 8} 300 C 690 270, 650 150, ${COL[3] + 20} 114`} strokeDasharray="5 5" />
        {/* powiadomienia wracają do użytkowników */}
        <path d={`M${COL[2] + W / 2} 384 V410 H${COL[0] + W / 2} V384`} strokeDasharray="5 5" />
        <path d={`M${COL[0] + W / 2} 308 V114`} strokeDasharray="5 5" />
      </g>

      {boxes.map((b) => (
        <BoxView key={b.title} b={b} />
      ))}

      <rect x={20} y={440} width={850} height={52} rx={10} className="fill-primary/5 stroke-primary/60" strokeWidth={1.5} strokeDasharray="6 4" />
      <text x={445} y={471} textAnchor="middle" className="fill-foreground" fontSize={14} fontWeight={600}>
        Monitoring i samonaprawa — czuwa nad wszystkimi usługami, sam restartuje te, które przestały odpowiadać
      </text>
    </svg>
    </div>
  )
}
