const TILES = [
  { h: 118, tone: "bg-rose-100", bar: "bg-rose-300" },
  { h: 74, tone: "bg-sky-100", bar: "bg-sky-300" },
  { h: 96, tone: "bg-amber-100", bar: "bg-amber-300" },
  { h: 132, tone: "bg-emerald-100", bar: "bg-emerald-300" },
  { h: 64, tone: "bg-violet-100", bar: "bg-violet-300" },
  { h: 104, tone: "bg-indigo-100", bar: "bg-indigo-300" },
  { h: 86, tone: "bg-orange-100", bar: "bg-orange-300" },
  { h: 120, tone: "bg-teal-100", bar: "bg-teal-300" },
];

/** Masonry —— 瀑布流（CSS columns，列高交错） */
export default function MasonryDemo() {
  return (
    <div className="absolute inset-0 bg-slate-50 p-3.5">
      <div className="h-full columns-3 gap-2.5">
        {TILES.map((t, i) => (
          <div
            key={i}
            className="mb-2.5 break-inside-avoid rounded-xl border border-slate-200/80 bg-white p-2 shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className={`rounded-lg ${t.tone}`} style={{ height: t.h * 0.55 }}>
              <div className={`m-2 h-1.5 w-2/3 rounded ${t.bar}`} />
              <div className={`mx-2 h-1.5 w-1/2 rounded ${t.bar} opacity-60`} />
            </div>
            <div className="mt-1.5 h-1.5 w-3/4 rounded bg-slate-200" />
            <div className="mt-1 h-1.5 w-1/2 rounded bg-slate-100" />
          </div>
        ))}
      </div>
    </div>
  );
}
