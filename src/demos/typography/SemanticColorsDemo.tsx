import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";
import { useI18n } from "../../i18n";



/** Semantic Colors —— 语义色四件套（底 10% + 边 30% + 深色文字） */
export default function SemanticColorsDemo() {
  const { t } = useI18n();
  const sems = [
    { label: t("成功 Success", "Success"), desc: t("保存完成 · 已上线", "Saved · live"), icon: CheckCircle2, text: "text-emerald-700", bg: "bg-emerald-500/10", border: "border-emerald-500/30", dot: "bg-emerald-500" },
    { label: t("警告 Warning", "Warning"), desc: t("额度将满 · 建议清理", "Quota nearly full · clean up"), icon: AlertTriangle, text: "text-amber-700", bg: "bg-amber-500/10", border: "border-amber-500/30", dot: "bg-amber-500" },
    { label: t("错误 Danger", "Danger"), desc: t("发布失败 · 请重试", "Release failed · retry"), icon: XCircle, text: "text-rose-700", bg: "bg-rose-500/10", border: "border-rose-500/30", dot: "bg-rose-500" },
    { label: t("信息 Info", "Info"), desc: t("新版本可用 · 查看日志", "New version available · view logs"), icon: Info, text: "text-sky-700", bg: "bg-sky-500/10", border: "border-sky-500/30", dot: "bg-sky-500" },
  ];
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2 bg-white px-4 pb-11 pt-12">
      {sems.map((s) => (
        <div key={s.label} className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 ${s.bg} ${s.border}`}>
          <s.icon size={14} className={`shrink-0 ${s.text}`} />
          <span className={`text-xs font-bold ${s.text}`}>{s.label}</span>
          <span className="ml-auto text-[10px] text-slate-500">{s.desc}</span>
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${s.dot}`} />
        </div>
      ))}
      <p className="mt-1 text-center text-[9px] text-slate-400">
        {t("颜色永远配图标双编码（色盲友好）· danger 红只留给错误", "Color always pairs with an icon (color-blind safe) · danger red is for errors only")}
      </p>
    </div>
  );
}
