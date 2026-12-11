import { useState } from "react";
import { useI18n } from "../../i18n";

/** Container Queries —— 真实 @container：拖滑杆改容器宽度，卡片自切换形态 */
export default function ContainerQueriesDemo() {
  const { t } = useI18n();
  const [w, setW] = useState(200);
  const horizontal = w >= 260; // 仅用于徽标展示；形态切换由真实 CSS @container 驱动

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-50 p-4 pb-10 pt-11">
      <div className="flex w-full items-center justify-between text-[9px] text-slate-400">
        <span className="font-mono tabular-nums">{t("容器", "container")} = {w}px</span>
        <span className={`rounded-full px-2 py-0.5 font-medium ${horizontal ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-500"}`}>
          {horizontal ? t("横排形态", "row form") : t("竖排形态", "stacked form")}
        </span>
      </div>
      {/* 容器宽度由滑杆控制；内部形态由 @container (min-width: 260px) 决定 */}
      <div className="fx-cq-wrap rounded-2xl border border-dashed border-slate-300 bg-white/60 p-2 transition-[width] duration-150" style={{ width: w }}>
        <div className="fx-cq-card rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm">
          <div className="fx-cq-thumb rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500" />
          <div className="min-w-0">
            <div className="truncate text-[11px] font-bold text-slate-800">{t("部署报告", "Deploy report")}</div>
            <div className="fx-cq-desc mt-0.5 text-[9px] leading-snug text-slate-400">
              {t("容器够宽才露出的次要描述", "Secondary copy, only when the container is wide enough")}
            </div>
          </div>
        </div>
      </div>
      <input
        type="range"
        min={170}
        max={330}
        value={w}
        onChange={(e) => setW(Number(e.target.value))}
        aria-label={t("容器宽度", "Container width")}
        className="h-1 w-44 accent-slate-800"
      />
      <p className="text-[9px] text-slate-400">
        {t("视口没变，变的是容器——组件自己负责", "Viewport unchanged — the component owns its form")}
      </p>
    </div>
  );
}
