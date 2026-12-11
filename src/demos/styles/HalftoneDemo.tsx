import { useState, type CSSProperties } from "react";
import { useI18n } from "../../i18n";

/** Halftone —— 半调网点（multiply 混合），点距滑块可调 */
export default function HalftoneDemo() {
  const { t } = useI18n();
  const [dot, setDot] = useState(9);
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#fef9c3]">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-200 via-orange-300 to-rose-300" />
      <div
        className="fx-halftone absolute inset-0 opacity-50 mix-blend-multiply"
        style={{ "--dot-size": `${dot}px` } as CSSProperties}
      />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <div className="text-2xl font-black tracking-widest text-slate-900/50">HALFTONE</div>
      </div>
      <label className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/85 px-3.5 py-1.5 text-[11px] font-medium text-slate-600 shadow-sm backdrop-blur">
        {t("点距", "Dot size")}
        <input
          type="range"
          min={5}
          max={18}
          value={dot}
          onChange={(e) => setDot(Number(e.target.value))}
          className="w-28 accent-slate-800"
        />
        <span className="w-8 text-right tabular-nums">{dot}px</span>
      </label>
    </div>
  );
}
