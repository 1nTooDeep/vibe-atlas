import { useState } from "react";

const SHADOWS = ["shadow-none", "shadow-sm", "shadow-md", "shadow-lg", "shadow-2xl"] as const;
const NAMES = ["L0 贴地", "L1 微浮", "L2 卡片", "L3 悬浮", "L4 弹层"] as const;

/** Elevation —— 滑杆 L0~L4：卡片逐渐放大并加深阴影，仿佛浮向屏幕前方 */
export default function ElevationDemo() {
  const [lv, setLv] = useState(2);
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-100 p-4">
      <div className="grid place-items-center">
        <div
          className={`flex h-24 w-44 flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white transition-all duration-200 ${SHADOWS[lv]}`}
          style={{ transform: `scale(${1 + lv * 0.05})` }}
        >
          <span className="text-sm font-bold text-slate-800">{NAMES[lv]}</span>
          <span className="mt-0.5 text-[10px] text-slate-400">海拔越高，阴影越大越散</span>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={4}
        value={lv}
        onChange={(e) => setLv(Number(e.target.value))}
        className="w-48 accent-sky-500"
        aria-label="Elevation level"
      />
    </div>
  );
}
