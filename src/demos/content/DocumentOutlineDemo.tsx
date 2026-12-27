import { useRef, useState } from "react";
import { BookOpen, ListTree } from "lucide-react";
import { useI18n } from "../../i18n";
import { frame, panel } from "./ContentShell";

export default function DocumentOutlineDemo() {
  const { t } = useI18n();
  const sections = [
    {title:t("什么是任务编排？","What is orchestration?"),body:t("任务编排将复杂需求拆分成更小的执行节点，再依据依赖关系组织执行。每个节点具有明确输入、输出与状态。节点可以独立运行，也可以依赖上游节点的产出，最终合成完整的交付物。","Orchestration decomposes a complex request into smaller execution nodes and coordinates their dependencies. Each node has defined inputs, outputs and a state. Nodes may run independently or consume upstream results, then combine into a deliverable.")},
    {title:t("依赖关系","Dependencies"),body:t("有向无环图可以表达执行先后关系。没有未完成前置依赖的节点进入可执行集合，调度器从中选择任务。不要将所有任务强制串行；独立节点可以并行，缩短关键路径。","A directed acyclic graph expresses execution order. Nodes without unfinished prerequisites enter the ready set, and the scheduler selects work from it. Independent nodes can run in parallel instead of imposing one long serial path.")},
    {title:t("异常与恢复","Failure and recovery"),body:t("执行失败后需要区分暂时性故障、不可继续的错误和可恢复中断。可重试故障需设置次数与时间上限；对于已形成的产物，先保留证据，再让负责人决定是否继续。","After failure, distinguish transient faults, terminal errors and resumable interruptions. Retryable failures need attempt and time limits. Keep artifacts and evidence already produced, then let the owner decide how to proceed.")},
    {title:t("验收与交付","Acceptance and delivery"),body:t("可用产物不等同于已验收成果。交付需要核对需求、产物版本和执行凭据。将候选产物、验收决定与最终发布状态分离，可以减少重复工作，并让后续问题可追溯。","A usable artifact is not the same as an accepted result. Delivery requires checking requirements, artifact revisions and execution evidence. Separate candidates, acceptance decisions and publication state to reduce rework and preserve traceability.")},
  ];
  const scroller = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement|null)[]>([]);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const navigate = (index: number) => {
    const viewport = scroller.current;
    const section = sectionRefs.current[index];
    if (viewport && section) {
      viewport.scrollTo({top: section.offsetTop});
      setActive(index);
    }
  };
  const track = () => {
    const viewport = scroller.current;
    if (!viewport) return;
    const max = viewport.scrollHeight - viewport.clientHeight;
    setProgress(max > 0 ? Math.round(viewport.scrollTop / max * 100) : 100);
    const next = sectionRefs.current.reduce((current, section, index) => section && section.offsetTop <= viewport.scrollTop + 12 ? index : current, 0);
    setActive(next);
  };

  return <div className={frame}>
    <section className={panel} aria-label={t("文档目录阅读示例","Document outline demo")}>
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2.5">
        <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-slate-700"><BookOpen size={16} className="shrink-0"/>{t("技术手册 · 任务编排","Engineering handbook · Orchestration")}</div>
        <span className="text-xs tabular-nums text-slate-600">{t("阅读进度","Reading progress")} {progress}%</span>
      </header>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label={t("阅读进度","Reading progress")} className="h-1 bg-slate-100"><div className="h-full bg-sky-600" style={{width:`${progress}%`}}/></div>
      <div className="grid min-w-0 @lg:grid-cols-[190px_minmax(0,1fr)]">
        <nav aria-label={t("文档章节","Document sections")} className="border-b border-slate-200 bg-slate-50 p-2 @lg:border-b-0 @lg:border-r @lg:px-3">
          <div className="hidden items-center gap-1.5 py-2 text-xs font-semibold text-slate-500 @lg:flex"><ListTree size={14}/>{t("本文目录","ON THIS PAGE")}</div>
          <label className="flex items-center gap-2 text-xs text-slate-600 @lg:hidden">{t("跳转章节","Jump to section")}
            <select aria-label={t("跳转章节","Jump to section")} value={active} onChange={event=>navigate(Number(event.target.value))} className="min-h-10 min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2 text-slate-800">{sections.map((section,index)=><option key={index} value={index}>{index+1}. {section.title}</option>)}</select>
          </label>
          <div className="hidden space-y-1 @lg:block">{sections.map((section,index)=><button type="button" key={index} aria-current={active===index?"location":undefined} onClick={()=>navigate(index)} className={`block min-h-10 w-full rounded-lg px-2 py-2 text-left text-xs focus-visible:outline-2 focus-visible:outline-sky-600 ${active===index?"bg-sky-100 font-semibold text-sky-800":"text-slate-600 hover:bg-slate-100"}`}>{index+1}. {section.title}</button>)}</div>
        </nav>
        <article ref={scroller} onScroll={track} tabIndex={0} aria-label={t("文档正文","Document body")} className="relative h-[258px] min-w-0 overflow-y-auto [overflow-wrap:anywhere]">
          {sections.map((section,index)=><section ref={element=>{sectionRefs.current[index]=element;}} key={index} className="min-h-[258px] px-4 pb-7 pt-5 sm:px-6">
            <span className="text-[11px] font-semibold text-slate-500">{t("章节","SECTION")} {String(index+1).padStart(2,"0")}</span>
            <h3 className="mb-3 mt-1 text-lg font-bold tracking-tight text-slate-900">{section.title}</h3>
            <p className="max-w-[65ch] text-sm leading-[1.85] text-slate-700">{section.body}</p>
          </section>)}
        </article>
      </div>
      <footer className="flex flex-wrap justify-between gap-2 border-t border-slate-200 px-3 py-2 text-[11px] text-slate-500"><span>{t("点击目录或滚动正文，当前章节随之更新。","Click the outline or scroll the article to track your current section.")}</span><span>{active+1}/{sections.length} {t("章节","sections")}</span></footer>
    </section>
  </div>;
}
