import { useState } from "react";
import { useI18n } from "../../i18n";

const BASE_Z = [10, 20, 30];

/** Z-Index —— 三张错位叠放卡片，点击置顶演示遮挡关系 */
export default function ZIndexDemo() {
  const { t } = useI18n();
  const [front, setFront] = useState(2);

  return (
    <div className="absolute inset-0 overflow-hidden bg-slate-100">
      <div className="relative h-full w-full">
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            onClick={() => setFront(i)}
            aria-label={t(`把卡片 ${i + 1} 置顶`, `Bring card ${i + 1} to front`)}
            className={`absolute h-24 w-[clamp(108px,46cqw,144px)] rounded-2xl border p-3 text-left shadow-md motion-safe:transition-[border-color,box-shadow] motion-safe:duration-200 ${
              front === i
                ? "border-indigo-400 ring-2 ring-indigo-300/60"
                : "border-slate-200"
            }`}
            style={{
              zIndex: front === i ? 40 : BASE_Z[i],
              left: `${8 + i * 14}%`,
              top: `${12 + i * 16}%`,
              backgroundColor: ["#ffffff", "#f1f5f9", "#eef2ff"][i],
            }}
          >
            <div className="text-[10px] font-bold text-slate-500">
              {t("卡片", "Card")} {i + 1}
            </div>
            <div className="mt-1 font-mono text-[10px] text-slate-700">
              z-index: {front === i ? 40 : BASE_Z[i]}
            </div>
          </button>
        ))}
      </div>
      <p className="absolute bottom-3 left-1/2 z-50 -translate-x-1/2 rounded-full bg-white/90 px-3 py-1 text-[10px] font-medium text-slate-500 shadow-sm">
        {t("点击任意卡片置顶", "Click a card to bring it to front")}
      </p>
    </div>
  );
}
