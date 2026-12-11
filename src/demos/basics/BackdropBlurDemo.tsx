import { useState } from "react";
import { useI18n } from "../../i18n";

/** Backdrop Blur —— 背景模糊度滑杆（模糊的是背后内容，不是自己） */
export default function BackdropBlurDemo() {
  const { t } = useI18n();
  const [blur, setBlur] = useState(10);
  return (
    <div className="absolute inset-0 overflow-hidden bg-slate-100">
      {/* 背后持续运动的彩色内容 */}
      <div className="fx-blob left-6 top-5 h-32 w-32 bg-gradient-to-br from-sky-400 to-cyan-300" />
      <div className="fx-blob fx-blob-2 bottom-3 right-8 h-36 w-36 bg-gradient-to-br from-rose-400 to-orange-300" />
      <div className="fx-blob fx-blob-3 right-24 top-2 h-24 w-24 bg-gradient-to-br from-violet-400 to-fuchsia-300" />
      <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 gap-4 px-4 opacity-70">
        {["bg-slate-800", "bg-slate-600", "bg-slate-800", "bg-slate-600", "bg-slate-800"].map((c, i) => (
          <div key={i} className={`h-1.5 flex-1 rounded-full ${c}`} />
        ))}
      </div>
      {/* 毛玻璃面板 */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/60 bg-white/25 px-6 py-4 text-center transition-all duration-150"
        style={{ backdropFilter: `blur(${blur}px)`, WebkitBackdropFilter: `blur(${blur}px)` }}
      >
        <div className="text-sm font-bold text-white drop-shadow-sm">Frosted Panel</div>
        <div className="mt-0.5 text-[10px] font-medium text-white/80">blur({blur}px)</div>
      </div>
      <label className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-medium text-slate-600 shadow-sm backdrop-blur">
        {t("模糊度", "Blur")}
        <input
          type="range"
          min={0}
          max={24}
          value={blur}
          onChange={(e) => setBlur(Number(e.target.value))}
          className="w-24 accent-sky-500"
        />
        <span className="w-10 text-right tabular-nums">{blur}px</span>
      </label>
    </div>
  );
}
