import { useState } from "react";
import { useI18n } from "../../i18n";

const PRESETS = ["fx-mesh-1", "fx-mesh-2", "fx-mesh-3"] as const;

/** Mesh Gradient —— 多光源融合网格渐变，可切换三组预设色板 */
export default function MeshGradientDemo() {
  const { t } = useI18n();
  const [idx, setIdx] = useState(0);
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className={`absolute inset-0 transition-all duration-700 ${PRESETS[idx]}`} />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500">Mesh Gradient</div>
        <div className="mt-1 font-serif text-xl italic text-slate-700">soft &amp; organic</div>
      </div>
      <button
        onClick={() => setIdx((i) => (i + 1) % PRESETS.length)}
        className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-1.5 text-[11px] font-medium text-slate-600 shadow-sm backdrop-blur transition hover:bg-white"
      >
        {t("换一组配色 →", "Shuffle palette →")}
      </button>
    </div>
  );
}
