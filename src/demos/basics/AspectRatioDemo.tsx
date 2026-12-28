import { useState } from "react";
import { useI18n } from "../../i18n";

const RATIOS = [
  { k: "1:1", v: "1 / 1" },
  { k: "4:3", v: "4 / 3" },
  { k: "16:9", v: "16 / 9" },
  { k: "21:9", v: "21 / 9" },
] as const;

/** Aspect Ratio —— 宽高比锁定的占位容器 */
export default function AspectRatioDemo() {
  const { t } = useI18n();
  const [r, setR] = useState<(typeof RATIOS)[number]>(RATIOS[2]);
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-50 px-3 pb-6 pt-8">
      <div className="flex min-h-0 flex-1 w-full items-center justify-center">
      <div
        className="flex w-full max-w-[130px] items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm motion-safe:transition-all duration-200"
        style={{ aspectRatio: r.v }}
      >
        <span className="text-xs font-semibold text-slate-400">{t("恒定", "Locked")} {r.k}</span>
      </div>
      </div>
      <div className="flex shrink-0 gap-1 rounded-full bg-white p-1 shadow-sm ring-1 ring-slate-200/70">
        {RATIOS.map((x) => (
          <button
            key={x.k}
            onClick={() => setR(x)}
            className={`rounded-full px-2 py-1 text-[11px] font-medium transition-colors ${r.k === x.k ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-800"}`}
          >
            {x.k}
          </button>
        ))}
      </div>
    </div>
  );
}
