import type { ReactNode } from "react";
import { useI18n } from "../../i18n";

/** Interactive States —— Hover / Active / Focus / Disabled 四态并列 */
export default function InteractiveStatesDemo() {
  const { t } = useI18n();
  return (
    <div className="absolute inset-0 grid grid-cols-2 gap-2.5 bg-white px-4 pb-12 pt-12">
      <State label={t("Hover 悬停", "Hover")} hint={t("轻浮 + 阴影", "lift + shadow")}>
        <button className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/25">
          {t("Hover 我", "Hover me")}
        </button>
      </State>
      <State label={t("Active 按下", "Active")} hint={t("压暗 + 缩放", "darken + shrink")}>
        <button className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-transform duration-100 active:scale-95 active:bg-slate-600">
          {t("按住试试", "Press me")}
        </button>
      </State>
      <State label={t("Focus 聚焦", "Focus")} hint={t("Tab 键或点击", "Tab key or click")}>
        <button className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-sky-500 focus-visible:outline-offset-2">
          {t("Tab 到我", "Tab to me")}
        </button>
      </State>
      <State label={t("Disabled 禁用", "Disabled")} hint={t("降透明 + 禁指针", "dimmed + no pointer")}>
        <button disabled className="cursor-not-allowed rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white opacity-40">
          {t("不可点", "Unavailable")}
        </button>
      </State>
    </div>
  );
}

function State({ label, hint, children }: { label: string; hint: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-2">
      {children}
      <div className="text-center leading-tight">
        <div className="text-[10px] font-bold text-slate-600">{label}</div>
        <div className="text-[9px] text-slate-400">{hint}</div>
      </div>
    </div>
  );
}
