import { useState } from "react";

type Mode = "none" | "black" | "blur";

/** Mask / Overlay —— 三档遮罩：无遮罩 / 纯黑纱 bg-black/50 / 模糊纱 backdrop-blur */
export default function MaskOverlayDemo() {
  const [mode, setMode] = useState<Mode>("black");
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* 伪照片 */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-400 via-indigo-400 to-violet-500">
        <div className="absolute right-8 top-6 h-11 w-11 rounded-full bg-white/90 blur-[1px]" />
        <div
          className="absolute bottom-0 h-14 w-full bg-indigo-900/70"
          style={{ clipPath: "polygon(0 100%, 0 50%, 28% 15%, 50% 60%, 72% 20%, 100% 55%, 100% 100%)" }}
        />
      </div>
      {/* 三档遮罩 */}
      {mode === "black" && (
        <div className="absolute inset-0 bg-black/50 transition-opacity duration-200" />
      )}
      {mode === "blur" && (
        <div className="absolute inset-0 bg-slate-950/35 backdrop-blur-sm transition-opacity duration-200" />
      )}
      <div className="absolute inset-x-0 bottom-11 text-center">
        <span className="text-sm font-bold text-white drop-shadow">文字始终压得住背景</span>
      </div>
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-0.5 rounded-full bg-white/90 p-1 shadow-sm backdrop-blur">
        {([
          ["none", "无遮罩"],
          ["black", "黑纱"],
          ["blur", "模糊纱"],
        ] as const).map(([m, label]) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors ${
              mode === m ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
