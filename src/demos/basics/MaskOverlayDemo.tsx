import { SegmentPill } from "./SegmentPill";
import { useI18n } from "../../i18n";
import { useState } from "react";

type Mode = "none" | "black" | "blur";

/** Mask / Overlay —— 三档遮罩：无遮罩 / 纯黑纱 bg-black/50 / 模糊纱 backdrop-blur */
export default function MaskOverlayDemo() {
  const {t}=useI18n();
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
      <div aria-hidden className={`absolute inset-0 pointer-events-none motion-safe:transition-[background-color,backdrop-filter] motion-safe:duration-200 ${mode==="black"?"bg-black/50":mode==="blur"?"bg-slate-950/35 backdrop-blur-sm":"bg-transparent backdrop-blur-none"}`} />
      <div className="absolute inset-x-0 bottom-11 text-center">
        <span className="text-sm font-bold text-white drop-shadow">{t("文字始终压得住背景","Text remains visible")}</span>
      </div>
      <div className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2">
        <SegmentPill value={mode} onChange={setMode} label={t("遮罩模式","Overlay mode")} options={[{value:"none",label:t("无遮罩","None")},{value:"black",label:t("黑纱","Scrim")},{value:"blur",label:t("模糊纱","Blur")}]}/>
      </div>
    </div>
  );
}
