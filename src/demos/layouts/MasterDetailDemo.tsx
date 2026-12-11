import { useState } from "react";
import { useI18n } from "../../i18n";

/** Master-Detail —— 左列表右详情，点击切换 */
export default function MasterDetailDemo() {
  const { t } = useI18n();
  const items = [
    { name: t("构建 #2041", "Build #2041"), meta: t("成功 · 42s", "passed · 42s"), tone: "bg-emerald-500" },
    { name: t("构建 #2042", "Build #2042"), meta: t("进行中 · 12s", "running · 12s"), tone: "bg-sky-500" },
    { name: t("构建 #2043", "Build #2043"), meta: t("已回滚", "rolled back"), tone: "bg-amber-500" },
    { name: t("构建 #2044", "Build #2044"), meta: t("排队中", "queued"), tone: "bg-slate-400" },
  ];
  const [sel, setSel] = useState(0);

  return (
    <div className="absolute inset-0 bg-slate-100 p-3.5">
      <div className="mx-auto flex h-full w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {/* Master：固定宽列表 */}
        <div className="w-32 shrink-0 border-r border-slate-100">
          {items.map((it, i) => (
            <button
              key={i}
              onClick={() => setSel(i)}
              className={`flex w-full items-center gap-2 border-l-2 px-2 py-2 text-left transition-colors ${
                i === sel
                  ? "border-sky-500 bg-sky-50"
                  : "border-transparent hover:bg-slate-50"
              }`}
            >
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${it.tone}`} />
              <span className={`truncate text-[10px] font-medium ${i === sel ? "text-slate-900" : "text-slate-500"}`}>
                {it.name}
              </span>
            </button>
          ))}
        </div>
        {/* Detail：独立工作区 */}
        <div className="flex min-w-0 flex-1 flex-col p-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="truncate text-xs font-bold text-slate-800">{items[sel].name}</span>
            <span className="shrink-0 text-[9px] text-slate-400">{items[sel].meta}</span>
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="h-1.5 w-full rounded bg-slate-100" />
            <div className="h-1.5 w-5/6 rounded bg-slate-100" />
            <div className="h-1.5 w-2/3 rounded bg-slate-100" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-10 rounded-lg bg-slate-50 ring-1 ring-slate-100" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
