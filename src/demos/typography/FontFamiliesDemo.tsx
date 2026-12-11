import { useState } from "react";
import { useI18n } from "../../i18n";



/** 字体三兄弟 —— Sans / Serif / Mono 切换对比 */
export default function FontFamiliesDemo() {
  const { t } = useI18n();
  const fams = [
    { k: "sans", label: "Sans", cls: "font-sans", sample: t("界面主力字体 · The quick brown fox 0123456789", "Interface workhorse · The quick brown fox 0123456789") },
    { k: "serif", label: "Serif", cls: "font-serif italic", sample: "Editorial Voice · The quick brown fox" },
    { k: "mono", label: "Mono", cls: "font-mono", sample: "const answer = 42; // 0O1lI" },
  ];
  const [sel, setSel] = useState(fams[0]);
  return (
    <div className="absolute inset-0 flex flex-col bg-white px-4 pb-4 pt-12">
      <div className="flex gap-1 self-start rounded-full bg-slate-100 p-1">
        {fams.map((f) => (
          <button
            key={f.k}
            onClick={() => setSel(f)}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${sel.k === f.k ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className={`mt-5 text-2xl leading-snug text-slate-900 transition-all duration-200 ${sel.cls}`}>
        {sel.sample}
      </div>
      <p className="mt-auto text-center text-[10px] leading-relaxed text-slate-400">
        {t("sans 管界面 · serif 管气质（编辑风标题）· mono 管代码与数据。同屏别超过 3 个字体家族。", "sans runs the UI · serif carries the voice · mono handles code & data. ≤3 families per screen.")}
      </p>
    </div>
  );
}
