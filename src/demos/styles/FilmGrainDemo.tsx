import { useState } from "react";
import { useI18n } from "../../i18n";

const LEVELS = [
  { key: "low", zh: "低", en: "Low", cls: "fx-grain-low" },
  { key: "mid", zh: "中", en: "Mid", cls: "fx-grain-mid" },
  { key: "high", zh: "高", en: "High", cls: "fx-grain-high" },
] as const;

/** Film Grain —— SVG 噪点颗粒，保留原型「三档强度切换」交互 */
export default function FilmGrainDemo() {
  const { t } = useI18n();
  const [lv, setLv] = useState<(typeof LEVELS)[number]["key"]>("mid");
  const active = LEVELS.find((l) => l.key === lv) ?? LEVELS[1];
  return (
    <div className="absolute inset-0 overflow-hidden bg-slate-900">
      {/* 伪夜景照片 */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-600 via-slate-800 to-slate-950">
        <div className="absolute right-10 top-7 h-12 w-12 rounded-full bg-amber-100/90 blur-[2px]" />
        <div className="absolute right-16 top-16 h-1.5 w-1.5 rounded-full bg-white/80" />
        {/* 城市剪影 */}
        <div className="absolute bottom-10 left-9 h-6 w-10 bg-slate-950/90" />
        <div className="absolute bottom-10 left-6 h-10 w-2 bg-slate-950/90" />
        <div className="absolute bottom-10 left-12 h-14 w-2 bg-slate-950/90" />
        <div className="absolute bottom-10 right-14 h-12 w-3 bg-slate-950/90" />
        <div className="absolute bottom-10 right-24 h-8 w-2 bg-slate-950/90" />
        <div className="absolute bottom-0 h-10 w-full bg-slate-950" />
      </div>
      {/* 噪点层（三档强度 + steps 微抖动） */}
      <div className={`fx-noise fx-grain-jitter absolute -inset-3 mix-blend-overlay ${active.cls}`} />
      {/* 三档切换 */}
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-0.5 rounded-full bg-black/50 p-1 backdrop-blur">
        {LEVELS.map((l) => (
          <button
            key={l.key}
            onClick={() => setLv(l.key)}
            className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${lv === l.key ? "bg-white text-slate-900" : "text-white/75 hover:text-white"}`}
          >
            {t(`颗粒${l.zh}`, `Grain ${l.en}`)}
          </button>
        ))}
      </div>
    </div>
  );
}
