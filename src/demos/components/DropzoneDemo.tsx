import { useEffect, useRef, useState } from "react";
import { FileText, RotateCcw, UploadCloud } from "lucide-react";
import { useI18n } from "../../i18n";

type Phase = "idle" | "over" | "uploading" | "done";

/** Dropzone —— dragover 高亮 → drop 投递 → 上传进度；按钮模拟 + 真实拖放都支持 */
export default function DropzoneDemo() {
  const { t } = useI18n();
  const [phase, setPhase] = useState<Phase>("idle");
  const [pct, setPct] = useState(0);
  const depth = useRef(0); // dragenter/leave 计数器：防子元素闪烁
  const timer = useRef(0);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const upload = () => {
    setPhase("uploading");
    setPct(0);
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      setPct((p) => {
        if (p + 12 >= 100) {
          window.clearInterval(timer.current);
          setPhase("done");
          return 100;
        }
        return p + 12;
      });
    }, 110);
  };

  const reset = () => {
    window.clearInterval(timer.current);
    setPhase("idle");
    setPct(0);
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-slate-50 p-4 pb-10 pt-11">
      <div
        role="button"
        tabIndex={0}
        aria-label={t("上传文件", "Upload a file")}
        onDragEnter={(e) => { e.preventDefault(); depth.current += 1; setPhase("over"); }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={() => { depth.current -= 1; if (depth.current <= 0) setPhase("idle"); }}
        onDrop={(e) => { e.preventDefault(); depth.current = 0; upload(); }}
        onClick={() => phase === "idle" && upload()}
        onKeyDown={(e) => e.key === "Enter" && phase === "idle" && upload()}
        className={`flex h-24 w-full max-w-[250px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed transition-colors ${
          phase === "over"
            ? "border-sky-500 bg-sky-50"
            : "border-slate-300 bg-white hover:border-slate-400"
        }`}
      >
        {phase === "done" ? (
          <div className="flex w-full items-center gap-2 px-4">
            <FileText size={18} className="shrink-0 text-sky-500" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[10px] font-semibold text-slate-700">report.pdf</div>
              <div className="text-[9px] text-emerald-600">{t("已上传 · 2.4MB", "Uploaded · 2.4MB")}</div>
            </div>
          </div>
        ) : phase === "uploading" ? (
          <div className="w-full px-5">
            <div className="flex items-center gap-1.5 text-[10px] font-medium text-slate-600">
              <FileText size={13} className="text-sky-500" /> report.pdf
              <span className="ml-auto font-mono tabular-nums text-[9px] text-slate-400">{pct}%</span>
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full bg-sky-500 transition-[width] duration-100" style={{ width: `${pct}%` }} />
            </div>
          </div>
        ) : (
          <>
            <UploadCloud size={20} className={phase === "over" ? "text-sky-500" : "text-slate-400"} />
            <span className="text-[10px] font-medium text-slate-500">
              {phase === "over" ? t("松手即上传", "Release to upload") : t("拖文件进来，或点击选择", "Drop a file, or click to pick")}
            </span>
            <span className="text-[8.5px] text-slate-400">PDF / CSV · ≤10MB</span>
          </>
        )}
      </div>
      <div className="flex gap-2">
        {phase === "idle" && (
          <button
            onMouseEnter={() => setPhase("over")}
            onMouseLeave={() => setPhase("idle")}
            onClick={upload}
            className="rounded-full bg-slate-900 px-3 py-1 text-[10px] font-medium text-white transition hover:bg-slate-700"
          >
            {t("模拟拖入文件", "Simulate a drag-in")}
          </button>
        )}
        {(phase === "done" || phase === "uploading") && (
          <button onClick={reset} className="flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-medium text-slate-500 transition hover:border-slate-300">
            <RotateCcw size={10} /> {t("重置", "Reset")}
          </button>
        )}
      </div>
    </div>
  );
}
