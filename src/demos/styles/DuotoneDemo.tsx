import { useState } from "react";
import { useI18n } from "../../i18n";

const PRESETS = [
  { name: "Ocean", light: "#38bdf8", dark: "#172554" },
  { name: "Sunset", light: "#fbbf24", dark: "#881337" },
] as const;

/** Duotone —— 灰度打底 + 双色染色（screen 亮部 / multiply 暗部） */
export default function DuotoneDemo() {
  const { t } = useI18n();
  const [p, setP] = useState(0);
  const cur = PRESETS[p];
  return (
    <div className="absolute inset-0 bg-slate-900 p-3">
      <div className="relative h-full overflow-hidden rounded-xl">
        {/* 底 = 暗部色 */}
        <div className="absolute inset-0" style={{ backgroundColor: cur.dark }}>
          {/* 伪照片（灰度）以 screen 混合 → 亮部保持白 */}
          <div className="absolute inset-0 grayscale contrast-125" style={{ mixBlendMode: "screen" }}>
            <div className="absolute inset-0 bg-gradient-to-b from-slate-100 via-slate-300 to-slate-500" />
            <div className="absolute right-8 top-6 h-10 w-10 rounded-full bg-white" />
            <div
              className="absolute bottom-0 h-16 w-full bg-slate-800"
              style={{ clipPath: "polygon(0 100%, 0 45%, 30% 10%, 55% 55%, 75% 25%, 100% 60%, 100% 100%)" }}
            />
          </div>
          {/* 亮部色 multiply 染色 */}
          <div className="absolute inset-0" style={{ backgroundColor: cur.light, mixBlendMode: "multiply" }} />
        </div>
        <button
          onClick={() => setP((v) => (v + 1) % PRESETS.length)}
          className="absolute bottom-2.5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/45 px-3.5 py-1.5 text-[11px] font-medium text-white backdrop-blur transition hover:bg-black/60"
        >
          {t("切换配色", "Switch palette")} · {cur.name}
        </button>
      </div>
    </div>
  );
}
