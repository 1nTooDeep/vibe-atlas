import { useState } from "react";
import { motion } from "motion/react";
import { useI18n } from "../../i18n";

/** Segmented Control —— 连体胶囊：局部参数切换（非页面级导航） */
export default function SegmentedControlDemo() {
  const { t } = useI18n();
  const ranges = [
    { k: "day", label: t("日", "Day"), value: "1.2k", delta: "+3.4%" },
    { k: "week", label: t("周", "Week"), value: "8.4k", delta: "+12.8%" },
    { k: "month", label: t("月", "Month"), value: "36.9k", delta: "+41.2%" },
  ];
  const [sel, setSel] = useState(0);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white p-4">
      <div className="flex rounded-full bg-slate-100 p-1">
        {ranges.map((r, i) => (
          <button
            key={r.k}
            aria-pressed={i === sel}
            onClick={() => setSel(i)}
            className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              i === sel ? "text-slate-900" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            {i === sel && (
              <motion.span
                layoutId="seg-demo-pill"
                className="absolute inset-0 rounded-full bg-white shadow-sm ring-1 ring-slate-200/70"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}
            <span className="relative z-10">{r.label}</span>
          </button>
        ))}
      </div>
      <motion.div
        key={sel}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.15 }}
        className="text-center"
      >
        <div className="text-2xl font-black tabular-nums text-slate-900">{ranges[sel].value}</div>
        <div className="mt-0.5 text-[10px] text-slate-400">
          {t("API 调用", "API calls")} · <span className="text-emerald-600">{ranges[sel].delta}</span>
        </div>
      </motion.div>
      <p className="text-[10px] text-slate-400">
        {t("切换的是时间粒度参数，不是页面导航", "Switches the granularity param, not the page")}
      </p>
    </div>
  );
}
