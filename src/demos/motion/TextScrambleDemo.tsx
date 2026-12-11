import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { useI18n } from "../../i18n";

const POOL = "!<>-_\\/[]{}=+*^?#";
const TARGET_ZH = "语义逐位确认";
const TARGET_EN = "DECODE THE SIGNAL";

/** Text Scramble —— 乱码翻滚逐位落定：rAF 驱动，只播一次，真文 sr-only */
export default function TextScrambleDemo() {
  const { locale, t } = useI18n();
  const target = locale === "zh" || locale === "zh-TW" ? TARGET_ZH : TARGET_EN;
  const [out, setOut] = useState(target);
  const [run, setRun] = useState(0);
  const raf = useRef(0);

  useEffect(() => {
    const start = performance.now();
    const D = 900;
    const tick = (now: number) => {
      const p = Math.min((now - start) / D, 1);
      const locked = Math.floor(p * p * target.length); // easeIn 锁定：后段加速落定
      let s = "";
      for (let i = 0; i < target.length; i++) {
        s += i < locked || target[i] === " " ? target[i] : POOL[Math.floor(Math.random() * POOL.length)];
      }
      setOut(s);
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else setOut(target);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [run, target]);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0d1220] p-4 pb-10 pt-11">
      <div className="relative">
        <span className="sr-only">{target}</span>
        <span aria-hidden className="font-mono text-xl font-bold tracking-[0.2em] text-emerald-400">
          {out}
        </span>
      </div>
      <div className="flex items-center gap-1.5 font-mono text-[8.5px] text-slate-500">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
        {t("流式解码 · 900ms · 逐位锁定", "streaming decode · 900ms · per-position lock")}
      </div>
      <button
        onClick={() => setRun((r) => r + 1)}
        className="flex items-center gap-1.5 rounded-full border border-emerald-500/40 px-3 py-1.5 text-[10px] font-medium text-emerald-300 transition hover:bg-emerald-500/10"
      >
        <RotateCcw size={11} /> {t("重播解码", "Replay decode")}
      </button>
    </div>
  );
}
