import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { useI18n } from "../../i18n";

const TARGETS = [
  { value: 12847, decimals: 0, suffix: "", zh: "活跃用户", en: "Active users" },
  { value: 99.98, decimals: 2, suffix: "%", zh: "可用性", en: "Uptime" },
  { value: 42, decimals: 0, suffix: "ms", zh: "P95 延迟", en: "P95 latency" },
];

const easeOutCubic = (p: number) => 1 - Math.pow(1 - p, 3);

/** Count-Up —— rAF 驱动 easeOut 数字滚动，tabular-nums 防宽度抖动 */
export default function CountUpDemo() {
  const { t } = useI18n();
  const [vals, setVals] = useState(TARGETS.map((x) => x.value));
  const raf = useRef(0);

  const play = () => {
    cancelAnimationFrame(raf.current);
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){setVals(TARGETS.map(x=>x.value));return;}
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1200, 1);
      const e = easeOutCubic(p);
      setVals(TARGETS.map((x) => x.value * e));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const fmt = (v: number, d: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white p-4">
      <div className="grid w-full max-w-[300px] grid-cols-3 gap-1">
        {TARGETS.map((x, i) => (
          <div key={x.en} className="text-center">
            <div className="text-base sm:text-lg font-mono font-black tabular-nums tracking-tight text-slate-900">
              {fmt(vals[i], x.decimals)}
              <span className="text-xs font-bold text-slate-400">{x.suffix}</span>
            </div>
            <div className="mt-0.5 text-[9px] text-slate-400">{t(x.zh, x.en)}</div>
          </div>
        ))}
      </div>
      <button
        onClick={play}
        className="flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-[10px] font-medium text-white transition hover:bg-slate-700"
      >
        <RotateCcw size={11} /> {t("从 0 滚一遍", "Roll from zero")}
      </button>
      <p className="text-[9px] text-slate-400">
        {t("easeOut 先快后慢 · 1200ms · 等宽数字", "easeOut fast-then-slow · 1200ms · tabular-nums")}
      </p>
    </div>
  );
}
