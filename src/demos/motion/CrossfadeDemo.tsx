import { useState } from "react";
import { CheckCircle2, FileClock } from "lucide-react";
import { useI18n } from "../../i18n";
import { button, frame, panel, primary } from "./TransitionDemoShell";

export default function CrossfadeDemo() {
  const { t } = useI18n();
  const [ready, setReady] = useState(false);
  const [animated, setAnimated] = useState(true);
  const layer = "absolute inset-0 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-4";
  const fade = animated ? "transition-opacity duration-300 ease-in-out motion-reduce:transition-none" : "";

  return <div className={frame}>
    <section className={panel} aria-label={t("交叉淡化示例","Crossfade demo")}>
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
        <span className="text-xs font-semibold text-slate-700">{t("同一区域，两种状态","Same region, two states")}</span>
        <div className="flex gap-1" role="group" aria-label={t("替换方式","Replacement style")}>
          <button type="button" className={button} aria-pressed={!animated} onClick={()=>setAnimated(false)}>{t("瞬时","Instant")}</button>
          <button type="button" className={button} aria-pressed={animated} onClick={()=>setAnimated(true)}>{t("交叉淡化","Crossfade")}</button>
        </div>
      </header>
      <div className="px-3 py-3">
        <div className="relative h-[112px]" data-motion-sample="crossfade">
          <div data-crossfade-layer="draft" aria-hidden={ready} className={`${layer} ${fade} ${ready?"opacity-0":"opacity-100"}`}>
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-800"><FileClock size={24}/></span>
            <div className="min-w-0"><p className="mb-1 text-sm font-semibold text-slate-900">{t("等待验收","Awaiting review")}</p><p className="text-xs leading-relaxed text-slate-600">{t("报告草稿已生成，尚未确认。","The draft is generated but not yet accepted.")}</p></div>
          </div>
          <div data-crossfade-layer="accepted" aria-hidden={!ready} className={`${layer} ${fade} ${ready?"opacity-100":"opacity-0"}`}>
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-800"><CheckCircle2 size={24}/></span>
            <div className="min-w-0"><p className="mb-1 text-sm font-semibold text-slate-900">{t("验收完成","Review complete")}</p><p className="text-xs leading-relaxed text-slate-600">{t("候选报告已被接受。","The candidate report has been accepted.")}</p></div>
          </div>
        </div>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] text-slate-500" role="status">{ready?t("当前：已验收（模拟）","Current: accepted (simulated)"):t("当前：待验收（模拟）","Current: pending (simulated)")}</p>
          <button type="button" className={primary} onClick={()=>setReady(value=>!value)}>{ready?t("返回待验收","Return to pending"):t("模拟验收成功","Simulate acceptance")}</button>
        </div>
      </div>
      <footer className="border-t border-slate-200 px-3 py-2 text-[11px] text-slate-500">{t("旧态淡出、新态淡入，容器尺寸不跳动。","The old state fades out as the new one fades in; the region keeps its size.")}</footer>
    </section>
  </div>;
}
