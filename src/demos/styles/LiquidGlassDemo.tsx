import { useState } from "react";
import { useI18n } from "../../i18n";

/** Liquid Glass —— 普通毛玻璃 vs 液态玻璃：边缘高光 + 提饱和 + 厚度 */
export default function LiquidGlassDemo() {
  const { t } = useI18n();
  const [liquid, setLiquid] = useState(true);

  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden bg-slate-200 p-4 pb-10 pt-11">
      {/* 鲜艳背景：玻璃必须垫在有内容的底上 */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute -left-6 top-2 h-32 w-32 rounded-full bg-sky-400" />
        <div className="absolute right-0 top-8 h-28 w-28 rounded-full bg-fuchsia-400" />
        <div className="absolute bottom-0 left-16 h-24 w-40 rounded-full bg-amber-300" />
      </div>

      <div
        className="relative flex w-full max-w-[250px] items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-300"
        style={
          liquid
            ? {
                backdropFilter: "blur(14px) saturate(180%)",
                WebkitBackdropFilter: "blur(14px) saturate(180%)",
                background: "rgb(255 255 255 / 0.14)",
                boxShadow:
                  "inset 0 0 0 1px rgb(255 255 255 / 0.4), inset 0 1px 0 rgb(255 255 255 / 0.55), 0 8px 32px rgb(0 0 0 / 0.2)",
              }
            : {
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                background: "rgb(255 255 255 / 0.25)",
                boxShadow: "0 2px 8px rgb(0 0 0 / 0.08)",
              }
        }
      >
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/30 text-sm">▶</span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-xs font-bold text-slate-900">Midnight Drive</div>
          <div className="text-[9px] text-slate-700/80">{t("正在播放", "Now playing")}</div>
        </div>
        <span className="font-mono text-[9px] text-slate-800/70">2:41</span>
      </div>

      <button
        role="switch"
        aria-checked={liquid}
        onClick={() => setLiquid((l) => !l)}
        className="absolute bottom-11 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-[10px] font-medium text-slate-700 shadow-sm backdrop-blur-sm transition hover:bg-white"
      >
        <span className={`relative h-3.5 w-6 rounded-full transition-colors ${liquid ? "bg-sky-500" : "bg-slate-300"}`}>
          <span className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-white shadow transition-all ${liquid ? "left-3" : "left-0.5"}`} />
        </span>
        {liquid ? t("液态玻璃", "Liquid glass") : t("普通毛玻璃", "Plain frosted")}
      </button>
    </div>
  );
}
