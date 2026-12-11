import { useState } from "react";
import { useI18n } from "../../i18n";

/** Skeleton —— 骨架屏 ↔ 已加载内容 一键切换（结构与真实内容对齐） */
export default function SkeletonDemo() {
  const { t } = useI18n();
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="absolute inset-0 flex flex-col bg-white px-3 pb-3 pt-12">
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 rounded-xl border border-slate-200 p-3">
        <div className="flex items-center gap-2.5">
          {loaded ? (
            <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 text-[10px] font-bold text-white">
              WZ
            </div>
          ) : (
            <div className="fx-shimmer h-9 w-9 rounded-full" />
          )}
          <div className="flex-1">
            {loaded ? (
              <>
                <div className="text-xs font-bold text-slate-800">{t("王哲 · 生产环境", "Wang Zhe · production")}</div>
                <div className="mt-0.5 text-[10px] text-slate-400">{t("3 分钟前发布了部署", "deployed 3 minutes ago")}</div>
              </>
            ) : (
              <>
                <div className="fx-shimmer h-2.5 w-1/2 rounded-md" />
                <div className="fx-shimmer mt-1.5 h-2 w-1/3 rounded-md" />
              </>
            )}
          </div>
        </div>
        {loaded ? (
          <div className="flex-1 rounded-lg bg-slate-50 p-2.5 text-[10px] leading-relaxed text-slate-500">
            {t("本次部署包含 12 个提交，构建耗时 42s，全部检查通过 ✓", "12 commits in this deploy, built in 42s, all checks passed ✓")}
          </div>
        ) : (
          <>
            <div className="fx-shimmer h-2 w-full rounded-md" />
            <div className="fx-shimmer h-2 w-5/6 rounded-md" />
            <div className="fx-shimmer h-12 w-full rounded-lg" />
          </>
        )}
      </div>
      <button
        onClick={() => setLoaded((l) => !l)}
        className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-slate-900 px-3.5 py-1.5 text-[11px] font-medium text-white"
      >
        {t("切换 加载中 / 已完成", "Toggle loading / loaded")}
      </button>
    </div>
  );
}
