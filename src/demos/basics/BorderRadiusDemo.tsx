import { useState } from "react";
import { useI18n } from "../../i18n";

/** Border Radius —— 双滑块对比「嵌套圆角一致（生硬）」vs「外 = 内 + 内边距（丝滑同心圆）」 */
export default function BorderRadiusDemo() {
  const { t } = useI18n();
  const [outer, setOuter] = useState(24);
  const [inner, setInner] = useState(12);
  const [concentric, setConcentric] = useState(true);

  const padding = 12;
  const effInner = concentric ? Math.max(0, outer - padding) : inner;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3.5 bg-slate-50 p-4">
      {/* 外层卡片 + 内层按钮 */}
      <div
        className="flex h-24 w-56 items-center justify-center border border-slate-200 bg-white shadow-sm transition-all duration-150"
        style={{ borderRadius: outer }}
      >
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-400">{t("外层", "Outer")}</span>
          <button
            className="bg-slate-900 px-4 py-2 text-[11px] font-semibold text-white transition-all duration-150"
            style={{ borderRadius: effInner }}
          >
            {t("内层按钮", "Inner button")}
          </button>
        </div>
      </div>
      {/* 双滑块 */}
      <div className="w-56 space-y-1.5">
        <label className="flex items-center gap-2 text-[10px] font-medium text-slate-500">
          <span className="w-10 shrink-0">{t("外层", "Outer")}</span>
          <input type="range" min={0} max={32} value={outer} onChange={(e) => setOuter(Number(e.target.value))} className="flex-1 accent-sky-500" />
          <span className="w-8 text-right tabular-nums">{outer}px</span>
        </label>
        <label className="flex items-center gap-2 text-[10px] font-medium text-slate-500">
          <span className="w-10 shrink-0">{t("内层", "Inner")}</span>
          <input
            type="range"
            min={0}
            max={32}
            value={concentric ? Math.max(0, outer - padding) : inner}
            onChange={(e) => {
              setConcentric(false);
              setInner(Number(e.target.value));
            }}
            className="flex-1 accent-indigo-500"
          />
          <span className="w-8 text-right tabular-nums">{effInner}px</span>
        </label>
      </div>
      <button
        onClick={() => setConcentric((c) => !c)}
        className={`rounded-full border px-3.5 py-1.5 text-[11px] font-medium transition-colors ${
          concentric
            ? "border-emerald-500 bg-emerald-500/10 text-emerald-700"
            : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
        }`}
      >
        {concentric ? "✓ " : ""}{t("自动同心：内 = 外 − 内边距", "Auto concentric: inner = outer − padding")}
      </button>
    </div>
  );
}
