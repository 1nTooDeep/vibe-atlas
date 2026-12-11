import { useState } from "react";
import { useI18n } from "../../i18n";

/** Dark Mode Surface —— 暗色三级表面：越浮越亮 + 亮边框（而非加深阴影） */
export default function DarkModeSurfaceDemo() {
  const { t } = useI18n();
  const [dark, setDark] = useState(true);
  return (
    <div className={`absolute inset-0 px-4 pb-4 pt-12 transition-colors duration-300 ${dark ? "bg-[#0b1220]" : "bg-slate-200"}`}>
      <div
        className={`h-full rounded-2xl border p-3.5 pb-12 transition-colors duration-300 ${dark ? "border-white/10 bg-[#111827]" : "border-slate-300 bg-white"}`}
      >
        <span className={`text-[9px] font-semibold ${dark ? "text-slate-400" : "text-slate-400"}`}>
          {t("卡片", "Card")} surface-1 · {dark ? "#111827" : "#ffffff"}
        </span>
        <div
          className={`mt-2.5 rounded-xl border p-3 transition-colors duration-300 ${dark ? "border-white/15 bg-[#1f2937]" : "border-slate-300 bg-slate-50"}`}
        >
          <span className={`text-[9px] font-semibold ${dark ? "text-slate-400" : "text-slate-500"}`}>
            {t("浮层", "Overlay")} surface-2 · {dark ? "#1f2937" : "#f8fafc"}
          </span>
          <div
            className={`mt-2 rounded-lg border p-2 text-[10px] font-medium transition-colors duration-300 ${dark ? "border-white/20 bg-[#374151] text-slate-200" : "border-slate-300 bg-white text-slate-600"}`}
          >
            {t("更浮一层 → 更亮一点（而不是阴影加深）", "One layer up → a bit lighter (never a deeper shadow)")}
          </div>
        </div>
      </div>
      <button
        onClick={() => setDark((d) => !d)}
        className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-slate-900 px-3.5 py-1.5 text-[11px] font-medium text-white"
      >
        {t("切换 明 / 暗", "Toggle light / dark")}
      </button>
    </div>
  );
}
