import { Monitor, Smartphone } from "lucide-react";
import { useState, type ReactNode } from "react";

export type ViewMode = "desktop" | "mobile";

/** 布局模块共用：Desktop / Mobile 视图切换按钮 */
export function ViewToggle({
  mode,
  onChange,
}: {
  mode: ViewMode;
  onChange: (m: ViewMode) => void;
}) {
  return (
    <div className="absolute right-3 top-3 z-10 flex gap-0.5 rounded-full bg-white/90 p-0.5 shadow-sm ring-1 ring-slate-200/80 backdrop-blur">
      <button
        aria-pressed={mode === "desktop"}
        onClick={() => onChange("desktop")}
        className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors ${mode === "desktop" ? "bg-slate-900 text-white" : "text-slate-400 hover:text-slate-700"}`}
      >
        <Monitor size={11} /> Desktop
      </button>
      <button
        aria-pressed={mode === "mobile"}
        onClick={() => onChange("mobile")}
        className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors ${mode === "mobile" ? "bg-slate-900 text-white" : "text-slate-400 hover:text-slate-700"}`}
      >
        <Smartphone size={11} /> Mobile
      </button>
    </div>
  );
}

/** 布局模块共用：设备外框（Desktop 全宽 / Mobile 窄屏居中） */
export function DeviceFrame({ mode, children }: { mode: ViewMode; children: ReactNode }) {
  return (
    <div className="absolute inset-0 bg-slate-100 p-3.5">
      <div
        className={`mx-auto flex h-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 ${mode === "mobile" ? "w-40" : "w-full"}`}
      >
        {children}
      </div>
    </div>
  );
}

/** 布局模块共用：视图切换状态 hook */
export function useViewMode(): [ViewMode, (m: ViewMode) => void] {
  return useState<ViewMode>("desktop");
}
