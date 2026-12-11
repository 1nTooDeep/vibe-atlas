import { useState } from "react";
import { PencilLine } from "lucide-react";
import { useI18n } from "../../i18n";

/** Hand-drawn —— 不对称 border-radius 抖边：重新手绘换一笔 */
const wobble = () => {
  const r = () => 120 + Math.floor(Math.random() * 160);
  const s = () => 8 + Math.floor(Math.random() * 20);
  return `${r()}px ${s()}px ${r()}px ${s()}px / ${s()}px ${r()}px ${s()}px ${r()}px`;
};

export default function SketchDemo() {
  const { t } = useI18n();
  const [seed, setSeed] = useState(0);
  const radius = wobble();
  const tilt = ((seed % 5) - 2) * 0.6;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#fffdf5] p-4 pb-10 pt-11">
      <div
        key={seed}
        className="w-full max-w-[240px] border-2 border-slate-800 bg-white p-3.5"
        style={{ borderRadius: radius, transform: `rotate(${tilt}deg)` }}
      >
        <div className="text-sm font-bold text-slate-800" style={{ fontFamily: "'Comic Sans MS', 'Segoe Print', cursive" }}>
          {t("先画出来，再聊对错", "Sketch first, argue later")}
        </div>
        <p className="mt-1 text-[10px] leading-relaxed text-slate-500">
          {t("草稿感让每个人都敢提意见", "Draft feel makes everyone brave enough to comment")}
        </p>
        {/* 手绘箭头 */}
        <svg width="70" height="22" viewBox="0 0 70 22" fill="none" className="mt-1.5">
          <path d="M3 14 Q 20 6, 38 12 T 62 9" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M56 4 L 63 9 L 55 14" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>
      <button
        onClick={() => setSeed((s) => s + 1)}
        className="flex items-center gap-1.5 border-2 border-slate-800 bg-white px-3 py-1 text-[10px] font-semibold text-slate-800 transition hover:bg-amber-50"
        style={{ borderRadius: "12px 4px 14px 5px / 5px 12px 4px 14px", transform: "rotate(0.8deg)" }}
      >
        <PencilLine size={11} /> {t("重新手绘", "Redraw")}
      </button>
    </div>
  );
}
