import type { ReactNode } from "react";
import { useI18n } from "../../i18n";

export function ChartFrame({ title, subtitle, controls, children, detail }: {
  title: string; subtitle: string; controls?: ReactNode; children: ReactNode; detail: ReactNode;
}) {
  const { t } = useI18n();
  return (
    <div className="flex h-full min-w-0 flex-col [justify-content:safe_center] overflow-y-auto px-2 pb-3 pt-8 sm:px-5">
      <section className="mx-auto w-full max-w-3xl shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <header className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 px-3 py-3 sm:px-5">
          <div className="min-w-0">
            <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold text-slate-500"><span className="size-2 rounded-full bg-teal-500"/>{t("示例数据", "Sample data")}</div>
            <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
            <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
          </div>
          {controls}
        </header>
        <div className="px-3 py-3 sm:px-5">{children}</div>
        <div aria-live="polite" className="min-h-12 border-t border-slate-100 bg-slate-50 px-3 py-3 text-xs leading-relaxed text-slate-600 sm:px-5">{detail}</div>
      </section>
    </div>
  );
}

export function Segments<T extends string>({ label, items, selected, onChange }: {
  label: string; items: readonly { value: T; label: string }[]; selected: T; onChange: (value: T) => void;
}) {
  return <div role="group" aria-label={label} className="flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-0.5">
    {items.map(item => (
      <button type="button" key={item.value} aria-pressed={item.value === selected} onClick={() => onChange(item.value)}
        className={`min-h-9 rounded-md px-2.5 py-1 text-xs font-medium motion-safe:transition-colors motion-safe:duration-200 focus-visible:outline-2 focus-visible:outline-sky-700 ${item.value === selected ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>{item.label}</button>
    ))}
  </div>;
}

export function PointSelect({ label, selected, options, onChange }: { label: string; selected: number; options: string[]; onChange: (index: number) => void }) {
  return <label className="flex min-w-0 items-center gap-2 text-xs font-medium text-slate-600">
    <span className="shrink-0">{label}</span>
    <select value={selected} onChange={e => onChange(Number(e.target.value))} className="min-h-10 min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-800 focus-visible:outline-2 focus-visible:outline-sky-700">
      {options.map((option, index) => <option key={index} value={index}>{option}</option>)}
    </select>
  </label>;
}
