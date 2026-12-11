import { useState } from "react";
import { useI18n } from "../../i18n";

/** Dot Grid —— radial-gradient 点阵：间距滑杆 + 边缘渐隐开关 */
export default function DotGridDemo() {
  const { t } = useI18n();
  const [gap, setGap] = useState(16);
  const [fade, setFade] = useState(true);

  const mask = fade
    ? "radial-gradient(ellipse at center, black 35%, transparent 78%)"
    : undefined;

  return (
    <div className="absolute inset-0 flex flex-col bg-white pb-10 pt-11">
      <div className="relative mx-4 min-h-0 flex-1 overflow-hidden rounded-xl border border-slate-200">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgb(15 23 42 / 0.14) 1px, transparent 1px)",
            backgroundSize: `${gap}px ${gap}px`,
            maskImage: mask,
            WebkitMaskImage: mask,
          }}
        />
        {/* 点阵上的内容示例 */}
        <div className="absolute left-1/2 top-1/2 w-36 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-slate-200 bg-white p-2.5 text-center shadow-sm">
          <div className="text-[10px] font-bold text-slate-800">{t("架构画布", "Architecture canvas")}</div>
          <div className="mt-0.5 text-[8.5px] text-slate-400">{t("秩序先于信息", "Order before content")}</div>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-center gap-3 px-4">
        <label className="flex items-center gap-1.5 text-[9px] text-slate-400">
          {t("间距", "Spacing")}
          <input
            type="range"
            min={10}
            max={28}
            value={gap}
            onChange={(e) => setGap(Number(e.target.value))}
            className="h-1 w-20 accent-slate-800"
          />
          <span className="w-7 font-mono tabular-nums">{gap}px</span>
        </label>
        <button
          role="switch"
          aria-checked={fade}
          onClick={() => setFade((f) => !f)}
          className={`rounded-full px-2.5 py-1 text-[9px] font-medium transition ${fade ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-500"}`}
        >
          {t("边缘渐隐", "Edge fade")}
        </button>
      </div>
    </div>
  );
}
