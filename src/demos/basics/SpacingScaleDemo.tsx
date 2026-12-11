import { useState } from "react";
import { useI18n } from "../../i18n";

/** Spacing Scale —— 拥挤随机间距 vs 4px 栅格（外层 > 组间 > 元素） */
export default function SpacingScaleDemo() {
  const { t } = useI18n();
  const [grid, setGrid] = useState(true);

  const pad = grid ? "p-6" : "p-2.5";
  const gap = grid ? "gap-4" : "gap-2.5";
  const inner = grid ? "gap-1.5" : "gap-3";

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-50 px-4 pb-11 pt-12">
      <div
        className={`w-60 rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 ${pad}`}
      >
        <div className={`flex flex-col ${gap}`}>
          <div className={`flex flex-col ${inner}`}>
            <div className="h-2.5 w-2/3 rounded bg-slate-800" />
            <div className="h-1.5 w-full rounded bg-slate-300" />
            <div className="h-1.5 w-4/5 rounded bg-slate-200" />
          </div>
          <div className={`flex flex-col ${inner}`}>
            <div className="h-1.5 w-1/2 rounded bg-slate-300" />
            <div className="h-1.5 w-2/3 rounded bg-slate-200" />
          </div>
          <div className="flex gap-1.5">
            <span className="rounded-md bg-slate-900 px-2.5 py-1 text-[9px] font-semibold text-white">
              {t("保存", "Save")}
            </span>
            <span className="rounded-md border border-slate-300 px-2.5 py-1 text-[9px] text-slate-500">
              {t("取消", "Cancel")}
            </span>
          </div>
        </div>
      </div>
      <div className="flex gap-1 rounded-full bg-white p-1 shadow-sm ring-1 ring-slate-200/70">
        {([
          [false, "拥挤随机"],
          [true, "4px 栅格"],
        ] as const).map(([v, label]) => (
          <button
            key={label}
            onClick={() => setGrid(v)}
            className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
              grid === v ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {t(label, v ? "4px grid" : "Chaotic")}
          </button>
        ))}
      </div>
      <p className="text-center text-[10px] leading-relaxed text-slate-400">
        {grid
          ? t("外层 p-6 > 组间 gap-4 > 元素 gap-1.5（亲密性递减）", "Outer p-6 > group gap-4 > inner gap-1.5 (proximity)")
          : t("魔法数字乱用，亲密性倒置", "Magic numbers everywhere, proximity inverted")}
      </p>
    </div>
  );
}
