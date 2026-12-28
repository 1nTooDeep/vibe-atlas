import { useState, type ReactNode } from "react";
import { useI18n } from "../../i18n";

// A fictional, undirected transit network shared by the three views.
// Fixed coordinates preserve the mental map when emphasis or scale changes.
const W = 320, H = 128;
const BANDS = [
  { id: "port", en: "Port", zh: "港区", color: "#0e7490", x: 60, y: 68 },
  { id: "center", en: "Center", zh: "中心", color: "#7c3aed", x: 160, y: 56 },
  { id: "ridge", en: "Ridge", zh: "山脊", color: "#b45309", x: 260, y: 68 },
] as const;
const STATIONS = [
  { id: "quay", en: "Quay", zh: "码头", band: 0, x: 29, y: 41 },
  { id: "dock", en: "Dock", zh: "船坞", band: 0, x: 60, y: 94 },
  { id: "mill", en: "Mill", zh: "磨坊", band: 0, x: 92, y: 31 },
  { id: "union", en: "Union", zh: "联合站", band: 1, x: 151, y: 60 },
  { id: "park", en: "Park", zh: "公园", band: 1, x: 177, y: 102 },
  { id: "gate", en: "Gate", zh: "城门", band: 2, x: 223, y: 30 },
  { id: "lake", en: "Lake", zh: "湖畔", band: 2, x: 288, y: 58 },
  { id: "hill", en: "Hill", zh: "山丘", band: 2, x: 251, y: 99 },
] as const;
type StationId = typeof STATIONS[number]["id"];
const TRACKS: readonly (readonly [StationId, StationId])[] = [
  ["quay", "dock"], ["quay", "mill"], ["dock", "mill"], ["mill", "union"],
  ["dock", "park"], ["union", "park"], ["union", "gate"], ["park", "hill"],
  ["gate", "lake"], ["gate", "hill"], ["hill", "lake"],
];
const stations = new Map(STATIONS.map(n => [n.id, n]));
type Dot = { id: string; x: number; y: number; label: string; color: string; group?: boolean };
type Link = { a: string; b: string; count: number };
const tracks: Link[] = TRACKS.map(([a, b]) => ({ a, b, count: 1 }));
const focusClass = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700";

function useStations(): Dot[] {
  const { t } = useI18n();
  return STATIONS.map(n => ({ ...n, label: t(n.zh, n.en), color: BANDS[n.band].color }));
}

function Frame({ code, title, children }: { code: string; title: string; children: ReactNode }) {
  return <div className="flex h-full min-h-0 flex-col [justify-content:safe_center] overflow-y-auto px-3 pt-10 pb-2 sm:px-6 text-slate-800">
    <div className="mx-auto flex w-full max-w-[740px] min-w-0 shrink-0 flex-col overflow-hidden rounded-xl border border-slate-300 bg-[#fcfcf8] shadow-sm">
      <div className="flex items-center gap-2 border-b border-slate-200 px-2.5 py-1.5 text-[clamp(10px,1.9cqw,14px)] font-semibold">
        <span className="font-mono tracking-wider text-teal-700">{code}</span>
        <span className="h-3 border-l border-slate-300" />{title}
      </div>{children}
    </div>
  </div>;
}

function Diagram({ dots, links = tracks, active, neighbors, onSelect, view = `0 0 ${W} ${H}`, mini = false, children }: {
  dots: Dot[]; links?: Link[]; active?: string; neighbors?: Set<string>;
  onSelect?: (id: string) => void; view?: string; mini?: boolean; children?: ReactNode;
}) {
  const byId = new Map(dots.map(n => [n.id, n]));
  return <svg viewBox={view} className={mini ? "h-full w-full" : view === `0 0 ${W} ${H}` ? "h-[clamp(122px,36cqw,280px)] w-full atlas-fade-in" : "mx-auto block h-[clamp(122px,36cqw,280px)] w-full atlas-fade-in"} aria-hidden={onSelect ? undefined : true}>
    {links.map(({ a, b, count }) => {
      const n = byId.get(a)!, m = byId.get(b)!;
      const near = !neighbors || a === active || b === active;
      return <g key={a + ":" + b}>
        <line className="motion-safe:transition-[stroke,stroke-width] motion-safe:duration-200" x1={n.x} y1={n.y} x2={m.x} y2={m.y} stroke={near ? "#64748b" : "#d5dbe1"} strokeWidth={count > 1 ? 3.5 : near ? 2 : 1.5} />
        {count > 1 && <g transform={`translate(${(n.x + m.x) / 2} ${(n.y + m.y) / 2})`}>
          <rect x="-11" y="-7" width="22" height="14" rx="7" fill="#f1f5f9" stroke="#94a3b8"/>
          <text textAnchor="middle" y="3.5" fontSize="9" fontWeight="700" fill="#334155">×{count}</text>
        </g>}
      </g>;
    })}
    {dots.map(n => {
      const selected = n.id === active, near = !neighbors || neighbors.has(n.id) || selected;
      return <g key={n.id} transform={`translate(${n.x} ${n.y})`} role={onSelect ? "button" : undefined}
        aria-label={onSelect ? n.label : undefined} aria-pressed={onSelect ? selected : undefined} tabIndex={onSelect ? 0 : undefined}
        className={onSelect ? "group/node cursor-pointer outline-none" : undefined}
        onClick={onSelect ? () => onSelect(n.id) : undefined}
        onKeyDown={onSelect ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(n.id); } } : undefined}>
        {onSelect && <rect x="-22" y="-20" width="44" height="42" rx="7" fill="transparent" className="group-focus-visible/node:stroke-cyan-700" />}
        {selected && <circle r="12" fill="none" stroke={n.color} strokeWidth="2" />}
        {n.group ? <rect x="-13" y="-10" width="26" height="20" rx="6" fill="#fff" stroke={n.color} strokeWidth="3" />
          : <circle r={mini ? 5 : 6.5} fill={near ? "#fff" : "#f1f5f9"} stroke={near ? n.color : "#b9c3cd"} strokeWidth="3" />}
        {selected && <circle r="2.4" fill={n.color} />}
        {!mini && <text textAnchor="middle" y={n.group ? 25 : 20} fontSize="10.5" fontWeight={selected || n.group ? 750 : 600}
          fill={near ? "#263547" : "#667481"} stroke="#fcfcf8" strokeWidth="3" paintOrder="stroke">{n.label}</text>}
      </g>;
    })}{children}
  </svg>;
}

export function EgoNetworkDemo() {
  const { t } = useI18n(), dots = useStations();
  const [id, setId] = useState<StationId>("union");
  const n = stations.get(id)!;
  const adjacent = TRACKS.filter(e => e.includes(id)).map(e => e[0] === id ? e[1] : e[0]);
  return <Frame code="NET / 01" title={t("一跳邻域", "One-hop neighborhood")}>
    <Diagram dots={dots} active={id} neighbors={new Set(adjacent)} onSelect={v => setId(v as StationId)}/>
    <div aria-live="polite" className="border-t border-slate-200 bg-white px-3 py-1.5 text-[clamp(10px,1.9cqw,14px)] leading-snug">
      <strong key={id} className="atlas-fade-in text-xs">{t(n.zh, n.en)}</strong>
      <span className="ml-2 text-slate-500">{adjacent.length} {t("个直接邻居", "direct neighbors")}</span>
      <div className="text-slate-700">{adjacent.map(key => { const s = stations.get(key)!; return t(s.zh, s.en); }).join(" · ")}</div>
    </div>
  </Frame>;
}

export function ClusteredNetworkDemo() {
  const { t } = useI18n(), members = useStations();
  const [expanded, setExpanded] = useState(false);
  const groups = BANDS.map((g, i) => ({ ...g, group: true, label: t(g.zh, g.en) + " · " + STATIONS.filter(n => n.band === i).length }));
  const bundles = new Map<string, Link>();
  for (const [a, b] of TRACKS) {
    const [left, right] = [BANDS[stations.get(a)!.band].id, BANDS[stations.get(b)!.band].id].sort();
    if (left === right) continue;
    const key = left + ":" + right;
    bundles.set(key, { a: left, b: right, count: (bundles.get(key)?.count ?? 0) + 1 });
  }
  return <Frame code="NET / 02" title={t("行政区聚合", "District aggregation")}>
    <Diagram key={String(expanded)} dots={expanded ? members : groups} links={expanded ? tracks : [...bundles.values()]} />
    <div className="flex items-center justify-between gap-1 border-t border-slate-200 bg-white px-2.5 py-1">
      <span aria-live="polite" className="text-[clamp(10px,1.9cqw,14px)] leading-snug text-slate-600">{expanded ? t("8 站 · 11 条连线", "8 stops · 11 links") : t("3 区 · 2 束跨区连线", "3 districts · 2 bundles")}</span>
      <button type="button" aria-pressed={expanded} onClick={() => setExpanded(!expanded)}
        className={`min-h-11 shrink-0 rounded-lg bg-slate-900 px-2 text-[clamp(10px,1.9cqw,14px)] font-semibold text-white ${focusClass}`}>
        {expanded ? t("折叠行政区", "Collapse districts") : t("展开车站", "Expand stops")}
      </button>
    </div>
  </Frame>;
}

const VIEWS = [{ x: 0, y: 14 }, { x: 80, y: 47 }, { x: 160, y: 42 }] as const;
export function GraphMinimapDemo() {
  const { t } = useI18n(), dots = useStations();
  const [index, setIndex] = useState(1);
  const camera = VIEWS[index];
  const regions = [t("西", "West"), t("中", "Center"), t("东", "East")];
  return <Frame code="NET / 03" title={t("全局与局部", "Overview + detail")}>
    <div className="bg-slate-50"><Diagram key={index} dots={dots} view={`${camera.x} ${camera.y} 160 64`} /></div>
    <div className="flex items-center justify-between gap-1 border-t border-slate-200 bg-white px-2 py-1">
      <div className="h-[clamp(36px,9cqw,64px)] w-[clamp(90px,22cqw,160px)] shrink-0 rounded border border-slate-200 bg-slate-50">
        <Diagram mini dots={dots}>
          <rect x={camera.x + 1.5} y={camera.y + 1.5} width="157" height="61" fill="#06b6d41c" stroke="#0e7490" strokeWidth="4" />
        </Diagram>
      </div>
      <div className="flex items-center" role="group" aria-label={t("移动视窗", "Move viewport")}>
        {regions.map((r, i) => <button key={i} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}
          className={`min-h-11 rounded-md px-2 text-[clamp(10px,1.9cqw,14px)] font-semibold ${focusClass} ${i === index ? "bg-cyan-800 text-white" : "text-slate-600 hover:bg-slate-100"}`}>{r}</button>)}
      </div>
    </div>
  </Frame>;
}
