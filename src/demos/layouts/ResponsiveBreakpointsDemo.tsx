import { useState } from "react";
import { Monitor, Smartphone, Tablet } from "lucide-react";

const VIEWS = [
  { k: "desktop", label: "Desktop", icon: Monitor, width: 320, cols: 3, px: "≥ 1024" },
  { k: "tablet", label: "Tablet", icon: Tablet, width: 240, cols: 2, px: "≥ 768" },
  { k: "mobile", label: "Mobile", icon: Smartphone, width: 150, cols: 1, px: "≥ 640" },
] as const;

/** Responsive Breakpoints —— 画布真实缩窄：3 列 → 2 列 → 1 列 */
export default function ResponsiveBreakpointsDemo() {
  const [view, setView] = useState<(typeof VIEWS)[number]>(VIEWS[0]);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-100 p-4">
      <div
        className="rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300"
        style={{ width: view.width }}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-3 py-1.5">
          <span className="text-[10px] font-bold text-slate-700">{view.label}</span>
          <span className="text-[9px] tabular-nums text-slate-400">{view.px}px · {view.cols} 列</span>
        </div>
        <div
          className="grid gap-1.5 p-2.5 transition-all duration-300"
          style={{ gridTemplateColumns: `repeat(${view.cols}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="h-8 rounded-md bg-slate-100 ring-1 ring-slate-200/60" />
          ))}
        </div>
      </div>
      <div className="flex gap-1 rounded-full bg-white p-1 shadow-sm ring-1 ring-slate-200/70">
        {VIEWS.map((v) => (
          <button
            key={v.k}
            onClick={() => setView(v)}
            aria-pressed={view.k === v.k}
            className={`flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
              view.k === v.k ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <v.icon size={12} />
            {v.label}
          </button>
        ))}
      </div>
    </div>
  );
}
