import { useState } from "react";
import { useI18n } from "../../i18n";

/** Switch vs Checkbox —— 即时生效 vs 提交生效 */
export default function SwitchCheckboxDemo() {
  const { t } = useI18n();
  const [dark, setDark] = useState(false);
  const [checked, setChecked] = useState({ cache: false, compress: false });
  const [applied, setApplied] = useState({ cache: false, compress: false });
  const dirty = checked.cache !== applied.cache || checked.compress !== applied.compress;

  return (
    <div className="absolute inset-0 grid grid-cols-2 gap-2.5 bg-white px-3 pb-3 pt-12">
      {/* Switch：即时生效 */}
      <div className="flex flex-col rounded-2xl border border-slate-200/80 p-3">
        <div
          className={`flex flex-1 flex-col justify-center gap-2 rounded-xl transition-colors duration-200 ${
            dark ? "bg-[#111827]" : "bg-slate-50"
          }`}
        >
          <span className={`text-center text-[10px] font-medium ${dark ? "text-slate-300" : "text-slate-500"}`}>
            {dark ? t("暗色面板", "Dark panel") : t("浅色面板", "Light panel")}
          </span>
        </div>
        <div className="mt-2.5 flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-700">{t("Switch 开关", "Switch")}</span>
          <button
            role="switch"
            aria-checked={dark}
            onClick={() => setDark((d) => !d)}
            className={`relative h-5 w-9 rounded-full transition-colors ${dark ? "bg-emerald-500" : "bg-slate-300"}`}
          >
            <span
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${dark ? "left-[18px]" : "left-0.5"}`}
            />
          </button>
        </div>
        <p className="mt-1 text-[9px] leading-snug text-slate-400">{t("即时生效 · PATCH 心智", "Instant · PATCH mindset")}</p>
      </div>

      {/* Checkbox：提交生效 */}
      <div className="flex flex-col rounded-2xl border border-slate-200/80 p-3">
        <div className="flex flex-1 flex-col justify-center gap-1.5 rounded-xl bg-slate-50 p-2.5">
          {([
            ["cache", t("启用缓存", "Enable cache")],
            ["compress", t("压缩日志", "Compress logs")],
          ] as const).map(([k, label]) => (
            <label key={k} className="flex cursor-pointer items-center gap-1.5">
              <input
                type="checkbox"
                checked={checked[k]}
                onChange={(e) => setChecked((c) => ({ ...c, [k]: e.target.checked }))}
                className="h-3 w-3 accent-slate-900"
              />
              <span className={`text-[10px] ${checked[k] ? "font-semibold text-slate-800" : "text-slate-500"}`}>{label}</span>
            </label>
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-700">{t("Checkbox", "Checkbox")}</span>
          <button
            onClick={() => setApplied({ ...checked })}
            disabled={!dirty}
            className="rounded-md bg-slate-900 px-2.5 py-1 text-[10px] font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-30"
          >
            {t("应用", "Apply")}
          </button>
        </div>
        <p className="mt-1 text-[9px] leading-snug text-slate-400">
          {dirty
            ? t("勾了还没生效，点应用才提交", "Picked but not applied — hit Apply")
            : t(`已生效：${[applied.cache && t("缓存", "cache"), applied.compress && t("压缩", "compress")].filter(Boolean).join(" / ") || "无"}`, `Applied: ${[applied.cache && "cache", applied.compress && "compress"].filter(Boolean).join(" / ") || "none"}`)}
        </p>
      </div>
    </div>
  );
}
