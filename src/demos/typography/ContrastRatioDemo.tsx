import { useI18n } from "../../i18n";

const CASES = [
  { bg: "#ffffff", fg: "#0f172a", ratio: "16.7:1", grade: "AAA", gradeEn: "AAA", good: true },
  { bg: "#ffffff", fg: "#475569", ratio: "7.5:1", grade: "AA", gradeEn: "AA", good: true },
  { bg: "#ffffff", fg: "#94a3b8", ratio: "2.9:1", grade: "大字级", gradeEn: "large text", good: false },
  { bg: "#fde047", fg: "#ffffff", ratio: "1.9:1", grade: "不可读", gradeEn: "unreadable", good: false },
] as const;

/** Contrast Ratio —— WCAG AA 4.5:1：达标与不达标的组合对照 */
export default function ContrastRatioDemo() {
  const { t } = useI18n();
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2 bg-white px-4 pb-11 pt-12">
      {CASES.map((c) => (
        <div
          key={c.ratio}
          className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 px-3 py-2"
        >
          <span
            className="flex h-8 w-20 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold"
            style={{ backgroundColor: c.bg, color: c.fg }}
          >
            正文示例
          </span>
          <span className="font-mono text-xs font-bold tabular-nums text-slate-800">{c.ratio}</span>
          <span
            className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
              c.good ? "bg-emerald-500/10 text-emerald-700" : "bg-rose-500/10 text-rose-700"
            }`}
          >
            {t(c.grade, c.gradeEn)}
          </span>
          {!c.good && (
            <span className="ml-auto hidden text-[9px] text-slate-400 sm:inline">
              {t("加深文字 / 换底色", "darken text or swap bg")}
            </span>
          )}
        </div>
      ))}
      <p className="text-center text-[10px] text-slate-400">
        {t("WCAG AA：正文 ≥ 4.5:1 · 大字 ≥ 3:1 · AAA 7:1", "WCAG AA: body ≥ 4.5:1 · large ≥ 3:1 · AAA 7:1")}
      </p>
    </div>
  );
}
