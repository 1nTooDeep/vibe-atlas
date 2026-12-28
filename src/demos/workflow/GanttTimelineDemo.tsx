import { useState } from "react";
import { CalendarRange } from "lucide-react";
import { useI18n } from "../../i18n";

const TASKS = [
  { id: "plan", zh: "制定计划", en: "Plan", start: 0, end: 1, deps: [], color: "bg-teal-600" },
  { id: "research", zh: "收集资料", en: "Research", start: 1, end: 4, deps: ["plan"], color: "bg-indigo-500" },
  { id: "analysis", zh: "数据分析", en: "Analysis", start: 1, end: 3, deps: ["plan"], color: "bg-sky-600" },
  { id: "report", zh: "汇总报告", en: "Report", start: 4, end: 6, deps: ["research", "analysis"], color: "bg-amber-600" },
] as const;
type TaskId = (typeof TASKS)[number]["id"];

export default function GanttTimelineDemo() {
  const { t } = useI18n();
  const [selected, setSelected] = useState<TaskId>("report");
  const task = TASKS.find((item) => item.id === selected)!;
  const names = (ids: readonly string[]) => ids.map((id) => {
    const item = TASKS.find((candidate) => candidate.id === id)!;
    return t(item.zh, item.en);
  }).join(" · ");
  return (
    <div className="flex h-full flex-col [justify-content:safe_center] overflow-y-auto px-3 pb-3 pt-10 sm:px-6">
      <div className="mx-auto w-full max-w-5xl shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800"><CalendarRange size={17} className="text-sky-700" />{t("报告任务计划", "Report task plan")}</div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{t("示例 · 6 分钟", "Example · 6 min")}</span>
        </header>
        <div className="overflow-x-auto px-3 pb-2" tabIndex={0} aria-label={t("任务甘特图，可横向滚动", "Gantt timeline, horizontally scrollable")}>
          <div className="min-w-[310px]">
            <div className="grid grid-cols-[minmax(84px,1fr)_3fr] items-center gap-3 border-b border-slate-100 py-2 text-xs text-slate-400">
              <span>{t("任务", "Task")}</span><div className="relative flex justify-between"><span>0m</span><span>1m</span><span>2m</span><span>3m</span><span>4m</span><span>5m</span><span>6m</span></div>
            </div>
            {TASKS.map((item) => {
              const active = selected === item.id;
              const prerequisite = (task.deps as readonly string[]).includes(item.id);
              return <button type="button" key={item.id} aria-pressed={active} onClick={() => setSelected(item.id)} className={`grid min-h-12 w-full grid-cols-[minmax(84px,1fr)_3fr] items-center gap-3 rounded-md border-b border-slate-100 px-1 text-left focus-visible:outline-2 focus-visible:outline-sky-600 motion-safe:transition-colors motion-safe:duration-200 ${active ? "bg-sky-50" : "hover:bg-slate-50"}`}>
                <span className="text-xs font-semibold text-slate-700">{t(item.zh,item.en)} {prerequisite && <span className="ml-1 text-[10px] text-indigo-700">↗</span>}</span>
                <span className="relative h-7 rounded bg-slate-50" style={{backgroundImage:"repeating-linear-gradient(to right, transparent 0, transparent calc(100% / 6 - 1px), #e2e8f0 calc(100% / 6 - 1px), #e2e8f0 calc(100% / 6))"}}>
                  <span className={`absolute inset-y-1 rounded-sm motion-safe:transition-[opacity,box-shadow] motion-safe:duration-200 ${item.color} ${active ? "ring-2 ring-sky-800 ring-offset-1" : prerequisite ? "opacity-90" : "opacity-60"}`} style={{left:`${item.start/6*100}%`,width:`${(item.end-item.start)/6*100}%`}}/>
                </span>
              </button>
            })}
          </div>
        </div>
        <div aria-live="polite" className="border-t border-slate-200 bg-slate-50 px-4 py-3">
          <strong key={selected} className="atlas-fade-in text-sm text-slate-800">{t(task.zh,task.en)} · {task.end-task.start}m</strong>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">{t("前置依赖：","Depends on: ")}{task.deps.length ? names(task.deps) : t("无","None")}</p>
        </div>
      </div>
    </div>
  );
}
