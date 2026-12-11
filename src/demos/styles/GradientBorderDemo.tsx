import { useState } from "react";
import { useI18n } from "../../i18n";

const GRADIENT = "linear-gradient(135deg, #38bdf8, #818cf8, #f472b6)";

/** Gradient Border —— 双 background 技法：padding-box 实色 + border-box 渐变 */
export default function GradientBorderDemo() {
  const { t } = useI18n();
  const [glow, setGlow] = useState(true);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0b1020] p-4">
      <div className="flex items-center gap-4">
        {/* 普通边框 */}
        <div className="w-28 rounded-2xl border border-white/15 bg-white/[0.04] p-3 text-center">
          <div className="text-[10px] font-semibold text-slate-400">{t("普通描边", "Plain border")}</div>
          <div className="mt-1 text-lg font-black text-slate-300">Free</div>
        </div>
        {/* 渐变描边（+可选光晕） */}
        <div className="relative">
          {glow && (
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-1 rounded-3xl opacity-50 blur-lg"
              style={{ background: GRADIENT }}
            />
          )}
          <div
            className="relative w-28 rounded-2xl p-3 text-center"
            style={{
              border: "1.5px solid transparent",
              background: `linear-gradient(#101632, #101632) padding-box, ${GRADIENT} border-box`,
            }}
          >
            <div className="text-[10px] font-semibold text-sky-300">{t("渐变描边", "Gradient")}</div>
            <div className="mt-1 text-lg font-black text-white">Pro</div>
          </div>
        </div>
      </div>
      <button
        role="switch"
        aria-checked={glow}
        onClick={() => setGlow((g) => !g)}
        className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-[10px] font-medium text-slate-300 transition hover:border-white/30"
      >
        <span className={`relative h-3 w-5 rounded-full transition-colors ${glow ? "bg-sky-500" : "bg-white/15"}`}>
          <span className={`absolute top-0.5 h-2 w-2 rounded-full bg-white transition-all ${glow ? "left-2.5" : "left-0.5"}`} />
        </span>
        {t("光晕副本（blur 垫底）", "Glow copy (blurred underneath)")}
      </button>
    </div>
  );
}
