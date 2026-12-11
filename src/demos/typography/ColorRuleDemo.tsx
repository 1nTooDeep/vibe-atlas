import { useState } from "react";
import { useI18n } from "../../i18n";

/** 60-30-10 —— 配色占比约束：合规 vs 违规对照 */
export default function ColorRuleDemo() {
  const { t } = useI18n();
  const [rule, setRule] = useState(true);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white px-4 pb-11 pt-12">
      <div
        className={`w-64 rounded-2xl border p-3 transition-colors duration-300 ${
          rule ? "border-slate-200 bg-slate-50" : "border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-amber-50"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className={`text-[10px] font-bold ${rule ? "text-slate-700" : "text-fuchsia-700"}`}>
            {rule ? t("合规版", "By the book") : t("违规版", "Rule breaker")}
          </span>
          <span className="flex gap-1">
            {(rule ? ["60%", "30%", "10%"] : ["彩色超支!"]).map((chip) => (
              <span
                key={chip}
                className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold ${
                  rule ? "bg-slate-200 text-slate-600" : "bg-rose-500 text-white"
                }`}
              >
                {chip}
              </span>
            ))}
          </span>
        </div>
        <div className={`mt-2 rounded-xl p-2.5 ${rule ? "bg-white" : "bg-white/70"}`}>
          <div className="h-1.5 w-1/2 rounded bg-slate-300" />
          <div className="mt-1.5 h-1.5 w-3/4 rounded bg-slate-100" />
          <div className="mt-2.5 flex gap-1.5">
            {rule ? (
              <>
                <button className="rounded-lg bg-indigo-600 px-3 py-1 text-[9px] font-bold text-white">
                  {t("立即升级", "Upgrade now")}
                </button>
                <button className="rounded-lg border border-slate-300 px-3 py-1 text-[9px] font-medium text-slate-600">
                  {t("稍后再说", "Later")}
                </button>
              </>
            ) : (
              <>
                <button className="rounded-lg bg-rose-500 px-2.5 py-1 text-[9px] font-bold text-white">{t("升级", "Upgrade")}</button>
                <button className="rounded-lg bg-emerald-500 px-2.5 py-1 text-[9px] font-bold text-white">{t("购买", "Buy")}</button>
                <button className="rounded-lg bg-amber-400 px-2.5 py-1 text-[9px] font-bold text-white">{t("续费", "Renew")}</button>
                <button className="rounded-lg bg-sky-500 px-2.5 py-1 text-[9px] font-bold text-white">{t("试用", "Trial")}</button>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="flex gap-1 rounded-full bg-slate-100 p-1">
        {([
          [true, "60-30-10 合规"],
          [false, "五颜六色"],
        ] as const).map(([v, label]) => (
          <button
            key={label}
            onClick={() => setRule(v)}
            className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
              rule === v ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            {t(label, v ? "60-30-10" : "Rainbow")}
          </button>
        ))}
      </div>
      <p className="text-center text-[10px] leading-relaxed text-slate-400">
        {t(
          "60% 中性背景 + 30% 辅助 + 10% 唯一强调色（只给主 CTA）",
          "60% neutral + 30% supporting + 10% single accent (primary CTA only)",
        )}
      </p>
    </div>
  );
}
