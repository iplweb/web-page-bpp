// Schemat architektury BPP — bez nazw narzędzi, tylko role usług, z piktogramami.
import type { LucideIcon } from "lucide-react"
import { Activity, Bell, Building2, Database, DatabaseBackup, ListOrdered, Server, ShieldCheck, Users } from "lucide-react"

const W = 180
const H = 100
const COL = [20, 240, 460, 700]
const ROW = [30, 190, 380]

type Box = { x: number; y: number; title: string; sub: string; stack?: boolean; icon: LucideIcon }

const boxes: Box[] = [
  { x: COL[0], y: ROW[0], title: "Użytkownicy", sub: "przeglądarka, telefon", icon: Users },
  { x: COL[1], y: ROW[0], title: "Serwer WWW", sub: "szyfrowanie i zapora", icon: ShieldCheck },
  { x: COL[2], y: ROW[0], title: "Serwery aplikacji", sub: "strony, logowanie, API", stack: true, icon: Server },
  { x: COL[3], y: ROW[0], title: "Serwer bazodanowy", sub: "dane i ich historia", icon: Database },
  { x: COL[1], y: ROW[1], title: "Monitoring", sub: "nadzoruje i restartuje usługi", icon: Activity },
  { x: COL[3], y: ROW[1], title: "Kopie zapasowe", sub: "co noc, także poza serwerem", icon: DatabaseBackup },
  { x: COL[0], y: ROW[2], title: "Powiadomienia", sub: "postęp prac na żywo", icon: Bell },
  { x: COL[1], y: ROW[2], title: "Serwery zadań", sub: "kilka procesów naraz", stack: true, icon: Server },
  { x: COL[2], y: ROW[2], title: "Kolejka zadań", sub: "importy, eksporty, raporty", icon: ListOrdered },
  { x: COL[3], y: ROW[2], title: "Systemy zewnętrzne", sub: "PBN, POL-on, Crossref…", icon: Building2 },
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
      <text x={cx} y={b.y + 84} textAnchor="middle" className="fill-muted-foreground" fontSize={12}>
        {b.sub}
      </text>
    </g>
  )
}

export function SchematArchitektury() {
  const r0 = ROW[0] + H / 2
  const r2 = ROW[2] + H / 2
  return (
    <>
      {/* Telefon: ta sama treść jako pionowa lista */}
      <ol className="space-y-3 md:hidden">
        {boxes.map((b) => (
          <li key={b.title} className="flex items-start gap-3 rounded-lg border p-3">
            <b.icon className="mt-0.5 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <div className="font-semibold">{b.title}</div>
              <div className="text-sm text-muted-foreground">{b.sub}</div>
            </div>
          </li>
        ))}
      </ol>
      <div className="hidden md:block">
      <svg viewBox="0 0 900 535" role="img" aria-labelledby="schemat-tytul" className="h-auto w-full">
        <title id="schemat-tytul">
          Schemat architektury BPP: użytkownicy łączą się przez serwer WWW z serwerami aplikacji, które korzystają z
          serwera bazodanowego i wprost wymieniają dane z systemami zewnętrznymi. Długie prace trafiają do kolejki zadań; wykonują je w tle serwery zadań, które wymieniają
          dane z systemami zewnętrznymi i przez powiadomienia pokazują użytkownikom postęp. Baza ma kopie zapasowe, a
          monitoring czuwa nad wszystkimi usługami.
        </title>
        <defs>
          <marker id="grot" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="fill-primary/70" />
          </marker>
        </defs>

        {/* obszar pracy w tle */}
        <rect x={8} y={ROW[2] - 42} width={COL[2] + W + 4} height={H + 58} rx={14} className="fill-primary/5 stroke-primary/30" strokeWidth={1.5} />
        <text x={COL[0] + W / 2 + 14} y={ROW[2] - 18} className="fill-primary" fontSize={14} fontWeight={700}>
          PRACA W TLE
        </text>

        <g className="stroke-primary/70" strokeWidth={2} fill="none" markerEnd="url(#grot)">
          <path d={`M${COL[0] + W} ${r0} H${COL[1] - 4}`} />
          <path d={`M${COL[1] + W} ${r0} H${COL[2] - 4}`} />
          <path d={`M${COL[2] + W + 18} ${r0} H${COL[3] - 4}`} markerStart="url(#grot)" />
          <path d={`M${COL[3] + W / 2} ${ROW[0] + H + 2} V${ROW[1] - 4}`} />
          {/* aplikacja zleca długie prace */}
          <path d={`M${COL[2] + W / 2} ${ROW[0] + H + 2} V${ROW[2] - 4}`} />
          {/* kolejka → serwery zadań → powiadomienia → użytkownicy */}
          <path d={`M${COL[2]} ${r2} H${COL[1] + W + 16}`} />
          <path d={`M${COL[1]} ${r2} H${COL[0] + W + 4}`} />
          <path d={`M${COL[0] + W / 2} ${ROW[2] - 2} V${ROW[0] + H + 4}`} />
          {/* serwery zadań ↔ systemy zewnętrzne (pod kolejką) */}
          <path d={`M${COL[1] + W / 2} ${ROW[2] + H + 4} V${ROW[2] + H + 40} H${COL[3] + W / 2} V${ROW[2] + H + 4}`} markerStart="url(#grot)" />
          {/* serwery aplikacji ↔ systemy zewnętrzne (wprost) */}
          <path d={`M${COL[2] + W - 12} ${ROW[0] + H + 4} L${COL[2] + W + 26} ${ROW[0] + H + 30} V${r2} H${COL[3] - 4}`} markerStart="url(#grot)" />
        </g>
        <text x={COL[2] + W / 2 + 10} y={ROW[1] + 50} className="fill-muted-foreground" fontSize={12}>
          długie prace
        </text>

        {boxes.map((b) => (
          <BoxView key={b.title} b={b} />
        ))}
      </svg>
      </div>
    </>
  )
}
