import { useState } from "react";
import { FileText, FolderOpen, RotateCcw } from "lucide-react";
import { useI18n } from "../../i18n";
import { renderMarkdown } from "../../demos/content/MarkdownEditorDemo";
import { button } from "./sceneControls";

const DOCS = [
  {id:"outline",name:["活动方案","Event outline"],body:[
    "# 周末社区市集\n\n以邻里交换、手作与独立摊位为主题的开放市集。\n\n## 活动安排\n- 09:00 摊主签到与布置\n- 10:00 市集开放\n- 15:30 手作体验\n- 17:00 收摊\n\n## 场地准备\n预留宽敞步行通道，配置饮水与休息区。\n\n> 参与者无需提前购票。",
    "# Weekend community market\n\nAn open market for neighbors, independent stalls and handmade goods.\n\n## Schedule\n- 09:00 Vendor check-in and setup\n- 10:00 Market opens\n- 15:30 Craft workshop\n- 17:00 Pack down\n\n## Venue\nKeep a wide pedestrian lane, with water and seating nearby.\n\n> No advance tickets needed."
  ]},
  {id:"supplies",name:["物资清单","Supplies"],body:[
    "# 物资清单\n\n## 公共区\n- 折叠桌 6 张\n- 导视牌 4 块\n- 垃圾分类桶 3 个\n\n## 摊位\n- **确认**：桌布、名牌、延长线\n- **备用**：胶带与便签\n\n现场负责人统一登记领取。",
    "# Supplies\n\n## Common area\n- 6 folding tables\n- 4 wayfinding signs\n- 3 sorting bins\n\n## Stalls\n- **Confirm**: tablecloths, labels, extension cords\n- **Spare**: tape and notes\n\nThe venue coordinator checks items out."
  ]},
  {id:"notes",name:["会议记录","Meeting notes"],body:[
    "# 筹备会议\n\n## 已确认\n- 周六开放\n- 西侧入口供摊主卸货\n\n## 待讨论\n志愿者分组与现场指示牌位置。",
    "# Planning meeting\n\n## Confirmed\n- Open on Saturday\n- West entrance for vendor unloading\n\n## To discuss\nVolunteer teams and the placement of signs."
  ]},
] as const;

type Mode="edit"|"split"|"preview";
export function DocumentWorkspace(){
  const {t}=useI18n();
  const [id,setId]=useState<string>(DOCS[0].id);
  const [mode,setMode]=useState<Mode>("split");
  const [drafts,setDrafts]=useState<Record<string,string>>({});
  const doc=DOCS.find(d=>d.id===id)!;
  const source=drafts[id]??t(doc.body[0], doc.body[1]);
  const modes: {value:Mode;label:string}[]=[{value:"edit",label:t("编辑","Edit")},{value:"split",label:t("并排","Split")},{value:"preview",label:t("预览","Preview")}];
  return <div className="grid min-w-0 @2xl:grid-cols-[154px_minmax(0,1fr)]">
    <aside className="min-w-0 border-b border-slate-200 bg-slate-50 p-3 @2xl:border-b-0 @2xl:border-r">
      <h3 className="flex items-center gap-1.5 px-1 text-xs font-semibold text-slate-600"><FolderOpen size={15}/>{t("市集筹备","Market planning")}</h3>
      <div className="mt-3 flex flex-wrap gap-1 @2xl:flex-col" role="group" aria-label={t("文件列表","Documents")}>
        {DOCS.map(d=><button type="button" key={d.id} aria-pressed={id===d.id} onClick={()=>setId(d.id)} className={`flex min-h-10 min-w-0 items-center gap-2 rounded-lg px-2 text-left text-xs focus-visible:outline-2 focus-visible:outline-sky-600 ${id===d.id?"bg-sky-100 font-semibold text-sky-900":"text-slate-700 hover:bg-slate-200/50"}`}><FileText size={14} className="shrink-0"/><span>{t(d.name[0], d.name[1])}</span>{drafts[d.id]!==undefined&&<span role="img" className="ml-auto size-1.5 shrink-0 rounded-full bg-sky-600" aria-label={t("有本地修改","Edited locally")}/>}</button>)}
      </div>
    </aside>
    <div className="min-w-0">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-3 py-3 @lg:px-4">
        <div className="min-w-0"><h3 className="text-sm font-semibold">{t(doc.name[0], doc.name[1])}<span className="font-normal text-slate-500">.md</span></h3><span className="text-[11px] text-slate-500">{t("本地草稿","Local draft")}</span></div>
        <div className="flex min-w-0 items-center gap-1.5">
          <div role="group" aria-label={t("编辑器视图","Editor view")} className="flex min-w-0 rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {modes.map(m=><button type="button" key={m.value} aria-pressed={mode===m.value} onClick={()=>setMode(m.value)} className={`min-h-10 rounded-md px-2.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-sky-600 ${mode===m.value?"bg-white text-sky-800 shadow-sm":"text-slate-600 hover:text-slate-900"}`}>{m.label}</button>)}
          </div>
          <button type="button" aria-label={t("重置当前草稿","Reset current draft")} disabled={drafts[id]===undefined} onClick={()=>setDrafts(prev=>{const next={...prev};delete next[id];return next;})} className={button+" size-11 px-0 disabled:opacity-40"}><RotateCcw size={15}/></button>
        </div>
      </header>
      <div className={`grid h-[490px] min-w-0 overflow-hidden @lg:h-[390px] motion-safe:transition-[grid-template-columns,grid-template-rows] motion-safe:duration-200 ${mode==="split"?"grid-rows-[minmax(0,1fr)_minmax(0,1fr)] @lg:grid-rows-1 @lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]":mode==="edit"?"grid-rows-[minmax(0,1fr)_minmax(0,0fr)] @lg:grid-rows-1 @lg:grid-cols-[minmax(0,1fr)_minmax(0,0fr)]":"grid-rows-[minmax(0,0fr)_minmax(0,1fr)] @lg:grid-rows-1 @lg:grid-cols-[minmax(0,0fr)_minmax(0,1fr)]"}`}>
        <div inert={mode==="preview"} aria-hidden={mode==="preview"} className={`flex min-h-0 min-w-0 flex-col overflow-hidden bg-slate-50 motion-safe:transition-opacity motion-safe:duration-200 ${mode==="preview"?"opacity-0":"opacity-100"}`}>
          <div className="border-b border-slate-200 px-3 py-2 text-[11px] font-semibold text-slate-500">Markdown</div>
          <textarea key={id} value={source} onChange={e=>setDrafts(prev=>({...prev,[id]:e.target.value}))} aria-label={t("文档内容","Document source")} spellCheck={false} className="min-h-0 w-full flex-1 resize-none p-3 font-mono text-xs leading-relaxed text-slate-800 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500 @lg:p-4"/>
        </div>
        <div inert={mode==="edit"} aria-hidden={mode==="edit"} className={`flex min-h-0 min-w-0 flex-col overflow-hidden border-slate-200 @lg:border-l motion-safe:transition-opacity motion-safe:duration-200 ${mode==="edit"?"opacity-0":"opacity-100"}`}>
          <div className="border-b border-slate-200 px-3 py-2 text-[11px] font-semibold text-slate-500">{t("实时预览","Live preview")}</div>
          <article key={id} aria-label={t("文档预览","Document preview")} tabIndex={0} className="min-h-0 flex-1 space-y-3 overflow-auto p-4 text-sm leading-relaxed text-slate-700 [overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-500">
            {source.trim()?renderMarkdown(source):<p className="text-slate-500">{t("文档为空","Document is empty")}</p>}
          </article>
        </div>
      </div>
      <footer className="flex justify-end border-t border-slate-200 px-3 py-2 text-[11px] tabular-nums text-slate-500">{source.length} {t("字符","characters")}</footer>
    </div>
  </div>
}
