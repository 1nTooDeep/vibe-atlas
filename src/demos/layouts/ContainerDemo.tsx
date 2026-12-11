import { useState } from "react";
import { useI18n } from "../../i18n";

/** Container —— 版心限宽容器 vs 通栏（一键切换对比） */
export default function ContainerDemo() {
  const { t } = useI18n();
  const [wide, setWide] = useState(false);
  return (
    <div className="absolute inset-0 bg-slate-100 p-3.5">
      <div className="relative h-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {/* 通栏背景条 */}
        <div className="absolute inset-x-0 top-0 h-9 bg-gradient-to-r from-sky-100 via-indigo-100 to-violet-100" />
        {/* 内容列 */}
        <div
          className={`mx-auto flex h-full flex-col gap-2 px-4 pt-12 transition-all duration-300 ${wide ? "max-w-none" : "max-w-44"}`}
        >
          <div className="h-2 w-1/2 rounded bg-slate-800" />
          <div className="h-2 w-full rounded bg-slate-200" />
          <div className="h-2 w-5/6 rounded bg-slate-200" />
          <div className="h-2 w-2/3 rounded bg-slate-200" />
        </div>
        {/* 版心标线 */}
        {!wide && (
          <div className="pointer-events-none absolute inset-y-3 left-1/2 w-44 -translate-x-1/2 rounded border border-dashed border-sky-400/80" />
        )}
        <span className="absolute right-2 top-2 text-[9px] font-semibold text-slate-400">{t("通栏背景", "Full-bleed backdrop")}</span>
        {!wide && (
          <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-medium text-sky-500">
            {t("max-w 版心 · 行长舒适", "max-w container · comfy line length")}
          </span>
        )}
        <button
          onClick={() => setWide((w) => !w)}
          className="absolute bottom-2 right-2 z-10 rounded-full bg-slate-900 px-3 py-1 text-[10px] font-medium text-white"
        >
          {wide ? t("回到版心", "Back to container") : t("切到通栏", "Go full-bleed")}
        </button>
      </div>
    </div>
  );
}
