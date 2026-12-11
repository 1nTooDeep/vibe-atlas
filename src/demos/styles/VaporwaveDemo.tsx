import { useState } from "react";
import { useI18n } from "../../i18n";

/** Vaporwave —— 条纹落日 + perspective 网格地板 + 扫描线 */
export default function VaporwaveDemo() {
  const { t } = useI18n();
  const [move, setMove] = useState(true);

  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-b from-[#1a0b2e] via-[#2d1b4e] to-[#0f0524] pb-10 pt-11">
      {/* 落日：径向渐变 + 横条纹裁切 */}
      <div
        aria-hidden
        className="absolute left-1/2 top-8 h-24 w-24 -translate-x-1/2 rounded-full"
        style={{
          background: "linear-gradient(to bottom, #fde047, #fb7185 55%, #c026d3)",
          maskImage:
            "repeating-linear-gradient(to bottom, black 0 6px, transparent 6px 9px)",
          WebkitMaskImage:
            "repeating-linear-gradient(to bottom, black 0 6px, transparent 6px 9px)",
        }}
      />
      {/* 网格地板 */}
      <div className="absolute inset-x-[-40%] bottom-0 h-24" style={{ perspective: "180px" }}>
        <div
          className={`h-full w-full ${move ? "fx-vapor-grid" : ""}`}
          style={{
            transform: "rotateX(62deg)",
            transformOrigin: "top center",
            backgroundImage:
              "repeating-linear-gradient(to right, rgb(240 171 252 / 0.55) 0 1px, transparent 1px 36px), repeating-linear-gradient(to bottom, rgb(240 171 252 / 0.55) 0 1px, transparent 1px 28px)",
          }}
        />
      </div>
      {/* 扫描线 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{ background: "repeating-linear-gradient(to bottom, transparent 0 2px, rgb(0 0 0 / 0.35) 2px 3px)" }}
      />
      {/* 文字避开落日 */}
      <div className="absolute left-4 top-12">
        <div className="text-sm font-black italic tracking-wide text-cyan-300">RETRO</div>
        <div className="text-[9px] tracking-[0.3em] text-fuchsia-300">FUTURE</div>
      </div>
      <button
        role="switch"
        aria-checked={move}
        onClick={() => setMove((m) => !m)}
        className="absolute bottom-11 right-3 rounded-full bg-white/10 px-2.5 py-1 text-[9px] font-medium text-fuchsia-200 backdrop-blur-sm transition hover:bg-white/20"
      >
        {move ? t("网格流动中", "Grid flowing") : t("网格已静止", "Grid frozen")}
      </button>
    </div>
  );
}
