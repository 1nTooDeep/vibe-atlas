import { useState } from "react";
import { SegmentPill } from "../basics/SegmentPill";
import { useI18n } from "../../i18n";

/** Segmented Control —— 连体胶囊：局部参数切换（非页面级导航） */
export default function SegmentedControlDemo() {
  const { t } = useI18n();
  const ranges = [
    { k: "day", label: t("日", "Day"), value: "1.2k", delta: "+3.4%" },
    { k: "week", label: t("周", "Week"), value: "8.4k", delta: "+12.8%" },
    { k: "month", label: t("月", "Month"), value: "36.9k", delta: "+41.2%" },
  ];
  const [sel, setSel] = useState("0");
  const current=Number(sel);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white p-4">
      <SegmentPill value={sel} onChange={setSel} label={t("时间粒度","Time range")} options={ranges.map((r,i)=>({value:String(i),label:r.label}))}/>
      <div key={sel} className="text-center atlas-fade-in">
        <div className="text-2xl font-black tabular-nums text-slate-900">{ranges[current].value}</div>
        <div className="mt-0.5 text-[10px] text-slate-400">
          {t("API 调用", "API calls")} · <span className="text-emerald-600">{ranges[current].delta}</span>
        </div>
      </div>
      <p className="text-[10px] text-slate-400">
        {t("切换的是时间粒度参数，不是页面导航", "Switches the granularity param, not the page")}
      </p>
    </div>
  );
}
