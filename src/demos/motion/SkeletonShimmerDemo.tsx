import { useState } from "react";
import { useI18n } from "../../i18n";

/** Skeleton Shimmer —— 扫光加载（点击重播动画） */
export default function SkeletonShimmerDemo() {
  const { t } = useI18n();
  const [run, setRun] = useState(0);
  return (
    <div className="absolute inset-0 bg-white p-4">
      <div key={run} className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2.5">
          <div className="fx-shimmer h-9 w-9 rounded-full" />
          <div className="flex-1 space-y-1.5">
            <div className="fx-shimmer h-2.5 w-1/2 rounded-md" />
            <div className="fx-shimmer h-2 w-1/3 rounded-md" />
          </div>
        </div>
        <div className="fx-shimmer h-2.5 w-full rounded-md" />
        <div className="fx-shimmer h-2.5 w-5/6 rounded-md" />
        <div className="fx-shimmer h-16 w-full rounded-xl" />
      </div>
      <button
        onClick={() => setRun((r) => r + 1)}
        className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-slate-900 px-3.5 py-1.5 text-[11px] font-medium text-white"
      >
        {t("↻ 重播扫光", "↻ Replay shimmer")}
      </button>
    </div>
  );
}
