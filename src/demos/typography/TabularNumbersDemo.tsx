import { useEffect, useState } from "react";
import { useI18n } from "../../i18n";

/** Tabular Numbers —— 等宽数字防跳动（左列会抖，右列不会） */
export default function TabularNumbersDemo() {
  const { t } = useI18n();
  const [val, setVal] = useState(1024.5);
  useEffect(() => {
    const t = window.setInterval(() => setVal((v) => v + (Math.random() * 24 - 9)), 700);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className="absolute inset-0 grid grid-cols-2 gap-3 bg-white px-4 pb-12 pt-12">
      {([
        { label: t("默认 proportional", "Default proportional"), cls: "" },
        { label: t("tabular-nums 开启", "tabular-nums on"), cls: "tabular-nums" },
      ] as const).map((col) => (
        <div key={col.label} className="flex flex-col rounded-2xl border border-slate-200/80 p-3">
          <span className="text-[9px] font-medium text-slate-400">{col.label}</span>
          <span className={`mt-1 text-[22px] font-bold text-slate-900 ${col.cls}`}>{val.toFixed(1)}</span>
          <span className={`mt-0.5 text-sm text-slate-600 ${col.cls}`}>¥ {(val * 7.31).toFixed(2)}</span>
          <span className={`mt-0.5 text-xs text-slate-400 ${col.cls}`}>{val.toFixed(0)} ms · P99</span>
          <span className="mt-auto pt-2 text-[9px] leading-snug text-slate-400">
            {t("数字持续变化 —— 看哪一列在左右乱跳", "Digits keep changing — watch which column sways")}
          </span>
        </div>
      ))}
    </div>
  );
}
