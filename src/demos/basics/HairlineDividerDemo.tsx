import { useState } from "react";
import { useI18n } from "../../i18n";

/** Hairline Divider —— 1px 发丝线 vs 无线 vs 2px 粗线 对比开关 */
export default function HairlineDividerDemo() {
  const { t } = useI18n();
  const [mode, setMode] = useState<"none" | "hairline" | "bold">("hairline");
  const rows = [t("我的项目", "My projects"), t("团队空间", "Team space"), t("共享给我", "Shared with me"), t("回收站", "Trash")];
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white p-4">
      <div className="w-full max-w-56 rounded-2xl border border-slate-200 bg-white p-1 shadow-sm">
        {rows.map((r, i) => (
          <div key={r}>
            {i > 0 && mode !== "none" && (
              <div className={mode === "hairline" ? "h-px bg-slate-900/10" : "h-0.5 bg-slate-900/20"} />
            )}
            <div className="px-3.5 py-2 text-xs font-medium text-slate-600">{r}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-1 rounded-full bg-slate-100 p-1 text-[11px] font-medium">
        {([
          ["none", t("无线", "None")],
          ["hairline", t("1px 发丝线", "1px hairline")],
          ["bold", t("2px 粗线", "2px bold")],
        ] as const).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setMode(k)}
            className={`rounded-full px-2.5 py-1 transition-colors ${mode === k ? "bg-white text-slate-800 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
