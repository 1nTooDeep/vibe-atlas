import { useI18n } from "../../i18n";

/** Sticky Header —— 真实可滚动的吸顶小剧场（框内滚动，导航到顶吸附） */
export default function StickyHeaderDemo() {
  const { t } = useI18n();
  return (
    <div className="absolute inset-0 bg-slate-100 p-3.5">
      <div className="mx-auto h-full w-full max-w-64 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="h-full overflow-y-auto">
          <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-slate-200 bg-white/85 px-3 py-2 backdrop-blur">
            <span className="h-1.5 w-6 rounded bg-slate-900" />
            <span className="text-[9px] font-semibold text-slate-500">{t("吸顶导航 · 往下滚试试", "Sticky nav · scroll down")}</span>
          </div>
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="border-b border-slate-100 px-3.5 py-2.5 text-[10px] text-slate-500">
              {t("内容区块 Section", "Content section")} {i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
