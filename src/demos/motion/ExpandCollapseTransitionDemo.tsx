import { useId, useState } from "react";
import { ChevronDown, Layers, ShieldCheck } from "lucide-react";
import { useI18n } from "../../i18n";
import { button, frame, panel } from "./TransitionDemoShell";

export default function ExpandCollapseTransitionDemo() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [animated, setAnimated] = useState(true);
  const detailsId = useId();

  return <div className={frame}>
    <section className={panel} aria-label={t("展开收起过渡示例", "Expand and collapse transition demo")}>
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"><Layers size={15}/>{t("布局高度对比","Layout height comparison")}</span>
        <div className="flex gap-1" role="group" aria-label={t("布局过渡","Layout transition")}>
          <button type="button" aria-pressed={!animated} className={button} onClick={()=>setAnimated(false)}>{t("瞬时","Instant")}</button>
          <button type="button" aria-pressed={animated} className={button} onClick={()=>setAnimated(true)}>{t("平滑","Smooth")}</button>
        </div>
      </header>
      <div className="space-y-2.5 bg-slate-50/40 px-3 py-3">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <button type="button" onClick={()=>setOpen(value=>!value)} aria-expanded={open} aria-controls={detailsId} className="flex min-h-11 w-full items-center justify-between gap-2 px-3 py-2 text-left font-semibold text-sm text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-600">
            <span>{t("高级配置","Advanced settings")}</span><ChevronDown size={17} className={`${animated?"transition-transform duration-300 motion-reduce:transition-none":""} ${open?"rotate-180":""}`}/>
          </button>
          <div id={detailsId} aria-hidden={!open} data-motion-sample="expand-collapse" style={{gridTemplateRows:open?"1fr":"0fr"}} className={`grid ${animated?"transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none":""}`}>
            <div className="min-h-0 overflow-hidden">
              <dl className="grid grid-cols-[minmax(0,1fr)_auto] gap-y-2 border-t border-slate-100 p-3 text-xs text-slate-700">
                <dt>{t("最大重试次数","Retry limit")}</dt><dd className="font-mono font-semibold">2</dd>
                <dt>{t("超时","Timeout")}</dt><dd className="font-mono font-semibold">60 s</dd>
                <dt>{t("失败时保留草稿","Preserve draft on error")}</dt><dd className="font-semibold text-emerald-700">{t("开启","On")}</dd>
              </dl>
            </div>
          </div>
        </div>
        <div data-following-row className="flex min-h-12 items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-2">
          <ShieldCheck size={17} className="shrink-0 text-slate-500"/><div className="min-w-0"><p className="text-xs font-semibold text-slate-700">{t("下方的权限设置","Permissions below")}</p><p className="text-[11px] text-slate-500">{t("随上方内容一起移动","Follows the expanding content")}</p></div>
        </div>
      </div>
      <footer className="border-t border-slate-200 px-3 py-2 text-[11px] text-slate-500">{t("展开/收起会改变真实布局高度，不是叠在内容上的浮层。","Expanding and collapsing change the real layout height, not an overlay.")}</footer>
    </section>
  </div>;
}
