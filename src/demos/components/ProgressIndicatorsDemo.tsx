import { useEffect, useRef, useState } from "react";
import { Check, Play, X } from "lucide-react";
import { useI18n } from "../../i18n";

/** Progress Indicators —— determinate 进度条 vs indeterminate 转圈 */
export default function ProgressIndicatorsDemo() {
  const { t } = useI18n();
  const [mode, setMode] = useState<"bar" | "spin">("bar");
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  const timer = useRef(0);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const run = () => {
    window.clearInterval(timer.current);
    setPct(0);
    setPhase("run");
    timer.current = window.setInterval(() => {
      setPct((p) => {
        const next = p + 4 + Math.random() * 6;
        if (next >= 100) {
          window.clearInterval(timer.current);
          setPhase("done");
          return 100;
        }
        return next;
      });
    }, 120);
  };

  const cancel = () => {
    window.clearInterval(timer.current);
    setPhase("idle");
    setPct(0);
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3.5 bg-white p-4 pb-10 pt-11">
      <div className="flex rounded-full bg-slate-100 p-0.5 text-[10px] font-medium">
        {(["bar", "spin"] as const).map((m) => (
          <button
            key={m}
            onClick={() => { setMode(m); cancel(); }}
            className={`rounded-full px-3 py-1 transition ${mode === m ? "bg-white text-slate-900 shadow-sm" : "text-slate-400"}`}
          >
            {m === "bar" ? t("已知总量", "Known total") : t("未知耗时", "Unknown")}
          </button>
        ))}
      </div>

      <div className="flex h-12 w-full max-w-[240px] items-center justify-center">
        {mode === "bar" ? (
          phase === "done" ? (
            <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
              <Check size={14} /> {t("导出完成 · 2.4MB", "Export done · 2.4MB")}
            </span>
          ) : (
            <div className="w-full">
              <div className="flex justify-between text-[9px] text-slate-400">
                <span>{t("导出中", "Exporting")}</span>
                <span className="font-mono tabular-nums">{Math.round(pct)}%</span>
              </div>
              <div role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-sky-500 transition-[width] duration-150" style={{ width: `${pct}%` }} />
              </div>
            </div>
          )
        ) : phase === "done" ? (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
            <Check size={14} /> {t("请求完成", "Request done")}
          </span>
        ) : (
          <div className="flex items-center gap-2.5">
            <span className={`h-5 w-5 rounded-full border-2 border-slate-200 border-t-sky-500 ${phase === "run" ? "animate-spin" : ""}`} />
            <span className="text-[10px] text-slate-400">
              {phase === "run" ? t("等待响应…", "Awaiting response…") : t("算不出百分比就转圈", "No percentage? Spin.")}
            </span>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <button onClick={run} className="flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1.5 text-[10px] font-medium text-white transition hover:bg-slate-700">
          <Play size={10} /> {t("跑一次", "Run")}
        </button>
        {phase === "run" && (
          <button onClick={cancel} className="flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-[10px] font-medium text-slate-500 transition hover:border-slate-300">
            <X size={10} /> {t("取消", "Cancel")}
          </button>
        )}
      </div>
    </div>
  );
}
