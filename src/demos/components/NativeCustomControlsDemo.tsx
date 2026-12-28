import { useId, useState } from "react";
import { Info, SlidersHorizontal } from "lucide-react";
import { useI18n } from "../../i18n";
import { StyledSelect } from "./StyledSelect";

function SampleTooltip({ description, label, native }: { description: string; label: string; native: boolean }) {
  const id = useId();
  const [shown,setShown] = useState(false);
  return <div className="relative flex min-h-[72px] items-start justify-center pt-1">
    <button type="button" title={native?description:undefined} aria-label={label} aria-describedby={native?undefined:id}
      onPointerEnter={native?undefined:e=>{if(e.pointerType!=="touch")setShown(true)}} onPointerLeave={native?undefined:e=>{if(e.currentTarget!==document.activeElement)setShown(false)}}
      onFocus={native?undefined:()=>setShown(true)} onBlur={native?undefined:()=>setShown(false)}
      onClick={native?undefined:()=>setShown(true)}
      onKeyDown={e=>{if(!native&&shown&&e.key==="Escape"){e.preventDefault();e.stopPropagation();setShown(false)}}}
      className="grid size-11 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-sky-600">
      <Info size={18} aria-hidden/>
    </button>
    {!native&&<div id={id} role="tooltip" className={`pointer-events-none absolute inset-x-0 top-[50px] z-10 rounded-lg bg-slate-900 px-2.5 py-1.5 text-center text-[10px] leading-relaxed text-white shadow-sm motion-safe:transition-[opacity,translate] motion-safe:duration-150 ${shown?"translate-y-0 opacity-100":"-translate-y-1 opacity-0"}`}>{description}</div>}
  </div>;
}

export default function NativeCustomControlsDemo(){
  const {t}=useI18n();
  const [native,setNative]=useState("3");
  const [custom,setCustom]=useState("3");
  const options=Array.from({length:12},(_,i)=>({value:String(i+1),label:t(`服务 ${String(i+1).padStart(2,"0")}`,`Service ${String(i+1).padStart(2,"0")}`)}));
  const description=t("每分钟自动刷新一次","Refreshes once per minute");
  const labels = (isNative: boolean)=>isNative?t("原生选择器","Native select"):t("定制选择器","Custom select");
  return <div className="h-full min-w-0 overflow-y-auto px-2 pb-3 pt-8 sm:px-5">
    <section className="mx-auto w-full max-w-4xl rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
      <header className="mb-3 flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
        <div><p className="flex items-center gap-1.5 text-[10px] font-semibold text-sky-700"><SlidersHorizontal size={13} aria-hidden/>{t("浏览器控件实验","Browser controls lab")}</p><h3 className="mt-1 text-sm font-semibold text-slate-900">{t("同一任务，两种控件","Same task, two controls")}</h3></div>
        <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-500">{t("实机行为","Live behavior")}</span>
      </header>
      <div className="grid min-w-0 gap-x-4 gap-y-3 @min-[560px]:grid-cols-2">
        {[true,false].map(isNative=><section key={String(isNative)} className="min-w-0 rounded-xl border border-slate-200 bg-slate-50/60 p-3">
          <div className="mb-3 flex flex-wrap items-center gap-2"><h4 className="text-xs font-semibold text-slate-900">{isNative?t("浏览器原生","Browser native"):t("Atlas 定制","Atlas custom")}</h4><span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${isNative?"bg-slate-200 text-slate-700":"bg-sky-50 text-sky-700"}`}>{isNative?t("系统接管","OS-managed"):t("样式可控","Style controlled")}</span></div>
          <div className="min-w-0 border-b border-slate-200 pb-3">
            <p className="mb-1.5 text-[10px] font-medium text-slate-600">01 · Select</p>
            {isNative?<select value={native} onChange={e=>setNative(e.target.value)} aria-label={labels(true)} className="block min-h-11 w-full min-w-0 appearance-auto rounded-lg border border-slate-300 bg-white px-2 text-xs text-slate-800 focus-visible:outline-2 focus-visible:outline-sky-600">{options.map(option=><option key={option.value} value={option.value}>{option.label}</option>)}</select>:<StyledSelect label={labels(false)} options={options} value={custom} onChange={setCustom}/>}
            <p className="mt-2 text-[10px] text-slate-600">{t("已选","Selected")}：{options.find(o=>o.value===(isNative?native:custom))?.label}</p>
            <p className="mt-1 text-[10px] leading-relaxed text-slate-500">{isNative?t("系统弹窗、样式因浏览器与设备而异。","System popup; appearance varies with browser and device."):t("自定义列表、选中勾选、箭头键、回车、Esc。","Styled list, checkmark, arrow keys, Enter, Esc.")}</p>
          </div>
          <div className="border-b border-slate-200 py-3">
            <p className="mb-1 text-[10px] font-medium text-slate-600">02 · {isNative?"title":"Tooltip"}</p>
            <SampleTooltip description={description} label={isNative?t("原生 title 提示","Native title hint"):t("定制 Tooltip 提示","Custom tooltip hint")} native={isNative}/>
            <p className="text-[10px] leading-relaxed text-slate-500">{isNative?t("鼠标停留由浏览器决定；触屏或键盘可能不显示。","Browser decides hover timing; touch or keyboard may not show it."):t("悬停、聚焦、点按可见；移开、失焦或 Esc 收起。","Hover, focus or tap to reveal; leave, blur or Esc to dismiss.")}</p>
          </div>
          <div className="pt-3">
            <p className="mb-1.5 text-[10px] font-medium text-slate-600">03 · Scrollbar</p>
            <div tabIndex={0} role="region" aria-label={isNative?t("原生滚动区域","Native scroll area"):t("自定义滚动区域","Custom scroll area")}
              className={`h-[88px] overflow-y-scroll overscroll-contain rounded-lg border border-slate-200 bg-white px-2 focus-visible:outline-2 focus-visible:outline-sky-600 ${isNative?"":"[scrollbar-color:#64748b_#f1f5f9] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-slate-100 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-500"}`}>
              {Array.from({length:12},(_,i)=><div key={i} className="flex min-h-8 items-center justify-between gap-2 border-b border-slate-100 text-[10px] text-slate-600"><span>{t("记录","Record")} {String(i+1).padStart(2,"0")}</span><span className="text-teal-700">{t("完成","Done")}</span></div>)}
            </div>
            <p className="mt-1.5 text-[10px] leading-relaxed text-slate-500">{isNative?t("默认滚动条可能自动隐藏。","Default scrollbar may auto-hide."):t("真实滚动区域，仅调整轨道和滑块，系统仍可覆盖。","Real scrolling, styled track/thumb; system may override.")}</p>
          </div>
        </section>)}
      </div>
      <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-[10px] leading-relaxed text-slate-600">{t("不必替换每一个原生控件；需要一致视觉时才定制，并保留等价的触屏和键盘行为。","Keep native controls where they fit. Customize when visual consistency matters, preserving touch and keyboard behavior.")}</p>
    </section>
  </div>;
}
