import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { DEMO_REGISTRY } from "../../demos/registry";
import type { DemoSize, GlossaryTerm } from "../../types/glossary";
import { useI18n } from "../../i18n";
import { AnnotationBadge } from "./AnnotationBadge";
import { LazyDemo } from "./LazyDemo";

/** Shared layout for browse and search grids; keep source order at every breakpoint. */
export const DEMO_LAYOUT: Record<DemoSize, { span: string; height: string }> = {
  compact: { span: "", height: "h-64" },
  wide: { span: "md:col-span-2", height: "h-[300px] md:h-[420px]" },
  showcase: { span: "col-span-full", height: "h-[340px] md:h-[500px]" },
};

export function DemoStage({ term, annotationsOn, className = "" }: { term: GlossaryTerm; annotationsOn: boolean; className?: string }) {
  const { t } = useI18n();
  const Demo = DEMO_REGISTRY[term.id];
  const fallback = <div className="grid h-full place-items-center text-xs text-slate-400">{t("Demo 施工中", "Demo under construction")}</div>;
  return <div data-demo-stage className={`relative min-w-0 overflow-hidden [container-type:inline-size] ${term.canvasBgClass ?? "bg-slate-50"} ${className}`}>
    {Demo ? <LazyDemo Demo={Demo} fallback={fallback} /> : fallback}
    <div className={`pointer-events-none absolute inset-0 motion-safe:transition-opacity motion-safe:duration-200 ${annotationsOn ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
      {term.annotations.slice(0, 3).map((point) => <AnnotationBadge key={point.label} point={point} />)}
    </div>
  </div>;
}

/** Native modal provides top-layer isolation, focus trapping and Escape support. */
export function ExpandedDemo({ term, annotationsOn, onClose }: { term: GlossaryTerm; annotationsOn: boolean; onClose: () => void }) {
  const { t } = useI18n();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, []);
  return <dialog ref={ref} aria-label={`${term.cnName} · ${t("展开演示", "Expand demo")}`} onCancel={(event) => { event.preventDefault(); onClose(); }}
    className="fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none overflow-hidden bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/60 sm:h-[min(88dvh,740px)] sm:w-[min(94vw,1120px)] sm:rounded-3xl">
    <div className="flex h-full min-h-0 flex-col">
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 px-4 py-3 sm:px-6">
        <div className="min-w-0"><p className="text-xs font-medium text-slate-500">{t("交互演示", "Interactive demo")}</p><h2 className="truncate text-lg font-bold">{term.cnName}</h2></div>
        <button type="button" onClick={onClose} aria-label={t("关闭演示", "Close demo")} className="grid size-11 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-sky-600"><X size={20} /></button>
      </header>
      <DemoStage term={term} annotationsOn={annotationsOn} className="min-h-0 flex-1" />
      <footer className="shrink-0 border-t border-slate-200 px-4 py-3 text-xs leading-relaxed text-slate-500 sm:px-6">{term.oneLiner}</footer>
    </div>
  </dialog>;
}
