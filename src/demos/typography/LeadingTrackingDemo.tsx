import { useState } from "react";
import { useI18n } from "../../i18n";

/** Leading & Tracking —— 标题收紧 / 正文放宽，切换 紧凑/舒展 对比呼吸感 */
export default function LeadingTrackingDemo() {
  const { t } = useI18n();
  const [roomy, setRoomy] = useState(false);

  return (
    <div className="absolute inset-0 flex flex-col bg-white px-4 pb-11 pt-12">
      <div className="flex gap-1 self-start rounded-full bg-slate-100 p-1">
        {([
          [false, "紧凑"],
          [true, "舒展"],
        ] as const).map(([v, label]) => (
          <button
            key={label}
            onClick={() => setRoomy(v)}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
              roomy === v ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <h3
        className={`mt-4 font-black text-slate-900 transition-all duration-200 ${
          roomy ? "text-2xl leading-relaxed tracking-normal" : "text-2xl leading-tight tracking-tighter"
        }`}
      >
        {t("大标题收紧字距，紧凑有力", "Tight headlines feel compact and strong")}
      </h3>
      <p
        className={`mt-2 max-w-[22rem] text-xs text-slate-600 transition-all duration-200 ${
          roomy ? "leading-loose" : "leading-normal"
        }`}
      >
        {t(
          "长段落正文要放宽行高（leading-relaxed / 1.75）才好读。中文正文建议 1.7~1.8；大标题配合 tracking-tight，一紧一松，排版的呼吸感就出来了。",
          "Body paragraphs need relaxed line-height (leading-relaxed / 1.75) to stay readable. CJK body reads best at 1.7–1.8; pair it with tracking-tight headlines — one tense, one loose, and the page breathes.",
        )}
      </p>
      <p className="mt-auto text-center text-[10px] text-slate-400">
        {t("标题：leading-tight + tracking-tight · 正文：leading-relaxed", "Headings: leading-tight + tracking-tight · Body: leading-relaxed")}
      </p>
    </div>
  );
}
