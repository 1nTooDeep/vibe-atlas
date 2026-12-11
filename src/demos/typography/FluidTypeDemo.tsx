import { useState } from "react";
import { useI18n } from "../../i18n";

/** Fluid Type —— clamp(24, 16 + 2.5vw, 48)：滑杆模拟视口，字号连续缩放 */
export default function FluidTypeDemo() {
  const { t } = useI18n();
  const [vw, setVw] = useState(768);
  // clamp(1.5rem, 1rem + 2.5vw, 3rem) @16px 基准
  const px = Math.min(48, Math.max(24, 16 + 0.025 * vw));
  const clamped = px === 24 ? t("保底", "floor") : px === 48 ? t("封顶", "cap") : t("弹性区", "elastic");

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white p-4 pb-10 pt-11">
      <div
        className="text-center font-black leading-tight tracking-tight text-slate-900 transition-[font-size] duration-100"
        style={{ fontSize: px }}
      >
        {t("流式字号", "Fluid Type")}
      </div>
      <div className="flex items-center gap-2 font-mono text-[9px] text-slate-400">
        <span>clamp(24px, 16px + 2.5vw, 48px)</span>
        <span className="rounded-full bg-slate-900 px-2 py-0.5 tabular-nums text-white">{px.toFixed(1)}px</span>
        <span className={`rounded-full px-2 py-0.5 ${clamped === t("弹性区", "elastic") ? "bg-sky-100 text-sky-700" : "bg-amber-100 text-amber-700"}`}>{clamped}</span>
      </div>
      <label className="flex items-center gap-2 text-[9px] text-slate-400">
        {t("模拟视口", "Simulated viewport")}
        <input
          type="range"
          min={320}
          max={1440}
          step={10}
          value={vw}
          onChange={(e) => setVw(Number(e.target.value))}
          className="h-1 w-36 accent-slate-800"
        />
        <span className="w-12 font-mono tabular-nums">{vw}px</span>
      </label>
      <p className="text-[9px] text-slate-400">
        {t("连续缩放，没有断点跳变", "Continuous scaling, no breakpoint jumps")}
      </p>
    </div>
  );
}
