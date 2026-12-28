import { useEffect, useRef, useState } from "react";
import { Square } from "lucide-react";
import { useI18n } from "../../i18n";

const TEXT_ZH =
  "部署流水线已通过全部检查：12 个提交、构建 42 秒、缓存命中率 98.2%。镜像已推送到生产仓库，等待你的最终确认即可上线。";
const TEXT_EN =
  "Pipeline passed all checks: 12 commits, built in 42s, cache hit rate 98.2%. The image is pushed to the production registry and awaits your final go.";

type Phase = "idle" | "loading" | "streaming" | "done" | "stopped";

/** Streaming Output —— 整段闪现 vs 流式输出 + 光标 + 停止生成 */
export default function StreamingTypewriterDemo() {
  const { locale, t } = useI18n();
  const [mode, setMode] = useState<"bulk" | "stream" | "shimmer">("stream");
  const [phase, setPhase] = useState<Phase>("idle");
  const [out, setOut] = useState("");
  const timers = useRef<number[]>([]);
  const interval = useRef<number | undefined>(undefined);

  const clearAll = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    window.clearInterval(interval.current);
    timers.current = [];
  };
  useEffect(() => clearAll, []);

  const stop = () => {
    clearAll();
    setPhase("stopped");
  };

  const run = () => {
    clearAll();
    setOut("");
    if (mode === "bulk") {
      setPhase("loading");
      timers.current.push(
        window.setTimeout(() => {
          setOut(locale === "zh" || locale==="zh-TW" ? TEXT_ZH : TEXT_EN);
          setPhase("done");
        }, 1400),
      );
    } else {
      setPhase("streaming");
      const full = locale === "zh" || locale==="zh-TW" ? TEXT_ZH : TEXT_EN;
      let i = 0;
      interval.current = window.setInterval(() => {
        i += mode==="shimmer"?6:2;
        setOut(full.slice(0, i));
        if (i >= full.length) {
          window.clearInterval(interval.current);
          setPhase("done");
        }
      }, mode==="shimmer"?200:40);
    }
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-white px-3 pb-11 pt-12">
      <div className="flex flex-wrap items-center justify-between gap-1">
        <div className="flex gap-1 rounded-full bg-slate-100 p-1">
          {([
            ["bulk", "整段返回"],
            ["stream", "流式输出"],
            ["shimmer", "扫光流式"],
          ] as const).map(([m, label]) => (
            <button
              key={m} aria-pressed={mode===m}
              onClick={() => {
                setMode(m);
                clearAll();
                setPhase("idle");
                setOut("");
              }}
              className={`rounded-full px-2 py-1 text-[10px] font-semibold transition-colors ${
                mode === m ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              {t(label, m === "bulk" ? "One shot" : m==="stream"?"Streaming":"Shimmer")}
            </button>
          ))}
        </div>
        {phase === "streaming" ? (
          <button
            onClick={stop}
            className="flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-1 text-[10px] font-semibold text-white"
          >
            <Square size={9} className="fill-current" /> {t("停止生成", "Stop")}
          </button>
        ) : (
          <button
            onClick={run}
            disabled={phase === "loading"}
            className="rounded-full bg-slate-900 px-3 py-1 text-[10px] font-semibold text-white transition disabled:opacity-40"
          >
            {t("生成回答", "Generate")}
          </button>
        )}
      </div>
      <div className="mt-2 min-h-0 flex-1 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-[11px] leading-relaxed text-slate-700">
        {phase === "loading" && (
          <span className="flex items-center gap-1.5 text-slate-400">
            <span className="h-3 w-3 motion-safe:animate-spin rounded-full border-2 border-slate-200 border-t-slate-500" />
            {t("请求中，等完整响应…", "Waiting for the full response…")}
          </span>
        )}
        {phase !== "loading" && (
          <>
            {mode==="shimmer" && phase==="streaming" ? <>{out.slice(0,-6)}<span key={out.length} className="atlas-stream-highlight">{out.slice(-6)}</span></>:out}
            {phase === "streaming" && (
              <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 motion-safe:animate-pulse bg-slate-900" />
            )}
            {phase === "stopped" && (
              <span className="ml-1.5 rounded bg-amber-500/10 px-1.5 py-0.5 text-[9px] font-medium text-amber-700">
                {t("已停止，保留已生成部分", "stopped — partial kept")}
              </span>
            )}
          </>
        )}
        {phase === "idle" && <span className="text-slate-300">{t("点「生成回答」开始对比", "Hit generate to compare")}</span>}
      </div>
      <p className="pt-1.5 text-center text-[10px] text-slate-400">
        {mode !== "bulk"
          ? t("流式：TTFB 后立刻有内容可读", "Streaming: readable right after TTFB")
          : t("整段：全程空白等待", "One shot: blank until everything arrives")}
      </p>
    </div>
  );
}
