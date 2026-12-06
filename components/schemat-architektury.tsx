// Schemat architektury BPP — bez nazw narzędzi, tylko role usług, z piktogramami.
import type { LucideIcon } from "lucide-react"
import {
  Bell,
  Building2,
  Database,
  DatabaseBackup,
  ListOrdered,
  Monitor,
  Server,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react"

const W = 190
const H = 100
const COL = [20, 240, 460, 680]
const ROW = [30, 190, 350]

type Box = { x: number; y: number; title: string; sub?: string; stack?: boolean; icon: LucideIcon }

const boxes: Box[] = [
  { x: COL[0], y: ROW[0], title: "Użytkownicy", sub: "przeglądarka, telefon", icon: Users },
  { x: COL[1], y: ROW[0], title: "Serwer WWW", sub: "szyfrowanie i zapora", icon: ShieldCheck },
  { x: COL[2], y: ROW[0], title: "Serwery aplikacji", sub: "strony, logowanie, API", stack: true, icon: Server },
  { x: COL[3], y: ROW[0], title: "Serwer bazodanowy", sub: "dane i ich historia", icon: Database },
  { x: COL[2], y: ROW[1], title: "Pamięć podręczna", sub: "szybkie strony publiczne", icon: Zap },
  { x: COL[3], y: ROW[1], title: "Kopie zapasowe", sub: "co noc, także poza serwerem", icon: DatabaseBackup },
  { x: COL[0], y: ROW[2], title: "Powiadomienia", sub: "postęp prac na żywo", icon: Bell },
  { x: COL[1], y: ROW[2], title: "Kolejka zadań", sub: "importy, eksporty, raporty", icon: ListOrdered },
  { x: COL[2], y: ROW[2], title: "Serwery zadań", sub: "praca w tle", stack: true, icon: Server },
  { x: COL[3], y: ROW[2], title: "Systemy zewnętrzne", sub: "PBN, POL-on, CrossRef…", icon: Building2 },
]

function BoxView({ b }: { b: Box }) {
  const cx = b.x + W / 2
  const Icon = b.icon
  return (
    <g>
      {b.stack && (
        <>
          <rect x={b.x + 12} y={b.y - 12} width={W} height={H} rx={10} className="fill-card stroke-primary/40" strokeWidth={1.5} />
          <rect x={b.x + 6} y={b.y - 6} width={W} height={H} rx={10} className="fill-card stroke-primary/60" strokeWidth={1.5} />
        </>
      )}
      <rect x={b.x} y={b.y} width={W} height={H} rx={10} className="fill-card stroke-primary" strokeWidth={2} />
      <Icon x={cx - 15} y={b.y + 12} width={30} height={30} strokeWidth={1.75} className="text-primary" aria-hidden="true" />
      <text x={cx} y={b.y + 64} textAnchor="middle" className="fill-foreground" fontSize={15} fontWeight={600}>
        {b.title}
      </text>
      {b.sub && (
        <text x={cx} y={b.y + 84} textAnchor="middle" className="fill-muted-foreground" fontSize={12}>
          {b.sub}
        </text>
      )}
    </g>
  )
}

export function SchematArchitektury() {
  const r0 = ROW[0] + H / 2
  const r2 = ROW[2] + H / 2
  return (
    <div className="overflow-x-auto">
      <svg viewBox="0 0 890 580" role="img" aria-labelledby="schemat-tytul" className="h-auto w-full min-w-[680px]">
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

        <g className="stroke-primary/70" strokeWidth={2} fill="none" markerEnd="url(#grot)">
          {/* górny rząd */}
          <path d={`M${COL[0] + W} ${r0} H${COL[1] - 4}`} />
          <path d={`M${COL[1] + W} ${r0} H${COL[2] - 4}`} />
          <path d={`M${COL[2] + W + 18} ${r0} H${COL[3] - 4}`} markerStart="url(#grot)" />
          {/* pamięć podręczna, kopie */}
          <path d={`M${COL[2] + W / 2} ${ROW[0] + H + 2} V${ROW[1] - 4}`} />
          <path d={`M${COL[3] + W / 2} ${ROW[0] + H + 2} V${ROW[1] - 4}`} />
          {/* do kolejki, do serwerów zadań, na zewnątrz */}
          <path d={`M${COL[2] + 30} ${ROW[0] + H + 2} L${COL[1] + W / 2 + 40} ${ROW[2] - 4}`} />
          <path d={`M${COL[1] + W} ${r2} H${COL[2] - 4}`} />
          <path d={`M${COL[2] + W + 18} ${r2} H${COL[3] - 4}`} markerStart="url(#grot)" />
          {/* serwery zadań korzystają z bazy */}
          <path d={`M${COL[2] + W + 8} ${ROW[2] - 10} C 700 300, 650 170, ${COL[3] + 20} ${ROW[0] + H + 4}`} strokeDasharray="5 5" />
          {/* powiadomienia wracają do użytkowników */}
          <path d={`M${COL[2] + W / 2} ${ROW[2] + H + 2} V${ROW[2] + H + 26} H${COL[0] + W / 2} V${ROW[2] + H + 4}`} strokeDasharray="5 5" />
          <path d={`M${COL[0] + W / 2} ${ROW[2] - 2} V${ROW[0] + H + 4}`} strokeDasharray="5 5" />
        </g>

        {boxes.map((b) => (
          <BoxView key={b.title} b={b} />
        ))}

        <rect x={20} y={505} width={850} height={56} rx={10} className="fill-primary/5 stroke-primary/60" strokeWidth={1.5} strokeDasharray="6 4" />
        <Monitor x={36} y={519} width={28} height={28} strokeWidth={1.75} className="text-primary" aria-hidden="true" />
        <text x={478} y={538} textAnchor="middle" className="fill-foreground" fontSize={13} fontWeight={600}>
          Monitoring i samonaprawa — czuwa nad wszystkimi usługami, sam restartuje te, które przestały odpowiadać
        </text>
      </svg>
    </div>
  )
}
