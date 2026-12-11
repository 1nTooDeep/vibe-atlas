import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { useI18n } from "../../i18n";

const PEOPLE = [
  { n: "Ada", c: "bg-sky-500" },
  { n: "Lin", c: "bg-emerald-500" },
  { n: "Kai", c: "bg-amber-500" },
  { n: "Mia", c: "bg-rose-500" },
  { n: "Rex", c: "bg-indigo-500" },
  { n: "Zoe", c: "bg-teal-500" },
  { n: "Ivy", c: "bg-fuchsia-500" },
  { n: "Max", c: "bg-orange-500" },
  { n: "Nia", c: "bg-cyan-600" },
];
const CAP = 5;

/** Avatar Stack —— 负 margin 叠压 + 白描边 + 「+N」；悬停展开 */
export default function AvatarStackDemo() {
  const { t } = useI18n();
  const [count, setCount] = useState(7);
  const [showAll, setShowAll] = useState(false);
  const shown = PEOPLE.slice(0, Math.min(count, CAP));
  const overflow = count - shown.length;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white p-4 pb-10 pt-11">
      <div className="text-[10px] text-slate-400">
        {t("正在协作", "Collaborating")} · <span className="font-semibold tabular-nums text-slate-600">{count}</span>
      </div>
      <div className="group flex items-center">
        {shown.map((p, i) => (
          <span
            key={p.n}
            title={p.n}
            className={`grid h-9 w-9 place-items-center rounded-full border-2 border-white text-[10px] font-bold text-white shadow-sm transition-all duration-200 group-hover:ml-0 ${p.c} ${i === 0 ? "" : "-ml-2.5"}`}
            style={{ zIndex: shown.length - i }}
          >
            {p.n[0]}
          </span>
        ))}
        {overflow > 0 && (
          <button
            onClick={() => setShowAll((s) => !s)}
            className="-ml-2.5 grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-slate-100 text-[10px] font-bold text-slate-500 shadow-sm transition-all duration-200 group-hover:ml-0 hover:bg-slate-200"
            style={{ zIndex: 0 }}
          >
            +{overflow}
          </button>
        )}
      </div>
      {showAll && overflow > 0 && (
        <div className="flex flex-wrap justify-center gap-1 rounded-xl bg-slate-50 px-3 py-1.5">
          {PEOPLE.slice(CAP, count).map((p) => (
            <span key={p.n} className="rounded-full bg-white px-2 py-0.5 text-[9px] font-medium text-slate-600 shadow-sm">
              {p.n}
            </span>
          ))}
        </div>
      )}
      <div className="flex items-center gap-2">
        <button onClick={() => { setCount((c) => Math.max(2, c - 1)); setShowAll(false); }} aria-label={t("减一人", "Remove one")} className="grid h-7 w-7 place-items-center rounded-full border border-slate-200 text-slate-500 transition hover:border-slate-300">
          <Minus size={12} />
        </button>
        <span className="text-[9px] text-slate-400">{t("悬停展开 · +N 可点开", "Hover to expand · +N opens the list")}</span>
        <button onClick={() => { setCount((c) => Math.min(PEOPLE.length, c + 1)); setShowAll(false); }} aria-label={t("加一人", "Add one")} className="grid h-7 w-7 place-items-center rounded-full border border-slate-200 text-slate-500 transition hover:border-slate-300">
          <Plus size={12} />
        </button>
      </div>
    </div>
  );
}
