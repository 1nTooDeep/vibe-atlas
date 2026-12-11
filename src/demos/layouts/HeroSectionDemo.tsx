import { DeviceFrame, useViewMode, ViewToggle } from "./kit";
import { useI18n } from "../../i18n";

/** Hero Section —— 首屏英雄区线框（Desktop / Mobile 切换） */
export default function HeroSectionDemo() {
  const { t } = useI18n();
  const [mode, setMode] = useViewMode();
  const mobile = mode === "mobile";
  return (
    <>
      <DeviceFrame mode={mode}>
        <div className="relative flex h-full w-full flex-col">
          <div className="absolute inset-0 bg-gradient-to-b from-sky-50 via-transparent to-transparent" />
          {/* 导航条 */}
          <div className="relative flex items-center justify-between border-b border-slate-100 px-3 py-1.5">
            <div className="h-1.5 w-8 rounded bg-slate-800" />
            {!mobile && (
              <div className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-1 w-6 rounded bg-slate-200" />
                ))}
              </div>
            )}
          </div>
          {/* Hero 内容 */}
          <div className="relative flex flex-1 flex-col items-center justify-center gap-2 px-4 text-center">
            <div className={`h-3 rounded bg-slate-900 ${mobile ? "w-4/5" : "w-2/3"}`} />
            <div className={`h-2 rounded bg-slate-300 ${mobile ? "w-3/5" : "w-1/2"}`} />
            <div className={`h-2 rounded bg-slate-200 ${mobile ? "w-1/2" : "w-2/5"}`} />
            <div className="mt-1.5 flex gap-1.5">
              <span className="rounded-full bg-slate-900 px-3 py-1 text-[9px] font-semibold text-white">{t("主 CTA", "Primary CTA")}</span>
              <span className="rounded-full border border-slate-300 px-3 py-1 text-[9px] text-slate-500">{t("次 CTA", "Secondary CTA")}</span>
            </div>
          </div>
          <div className="relative pb-2 text-center text-[8px] text-slate-300">
            {t("3 秒内讲清「你是谁 · 我能得到什么」", "Who you are & what I get — in 3 seconds")}
          </div>
        </div>
      </DeviceFrame>
      <ViewToggle mode={mode} onChange={setMode} />
    </>
  );
}
