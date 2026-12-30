import { useLayoutEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { useI18n } from "../../i18n";
import { StyledSelect } from "../../demos/components/StyledSelect";
import { button, field, primary } from "./sceneControls";

const PEOPLE=[
  {id:"mila",name:"Mila",initials:"ML",color:"bg-amber-100 text-amber-900"},
  {id:"leo",name:"Leo",initials:"LH",color:"bg-sky-100 text-sky-900"},
  {id:"nina",name:"Nina",initials:"NW",color:"bg-emerald-100 text-emerald-900"},
] as const;
const COLUMNS=["todo","doing","done"] as const;
type Status=typeof COLUMNS[number];
type Card={id:number;title:readonly [string,string];owner:string;status:Status;priority:"high"|"normal"};
const initial:Card[]=[
  {id:1,title:["设计活动导视","Design signs"],owner:"mila",status:"todo",priority:"normal"},
  {id:2,title:["确认志愿者名单","Confirm volunteers"],owner:"leo",status:"todo",priority:"high"},
  {id:3,title:["安排摊位位置","Plan stall layout"],owner:"nina",status:"doing",priority:"high"},
  {id:4,title:["准备宣传海报","Prepare posters"],owner:"mila",status:"doing",priority:"normal"},
  {id:5,title:["确认开放时间","Confirm opening hours"],owner:"leo",status:"done",priority:"normal"},
];
function Avatar({owner}: {owner:string}) {
  const person=PEOPLE.find(p=>p.id===owner)!;
  return <span role="img" aria-label={person.name} className={`grid size-7 shrink-0 place-items-center rounded-full text-[10px] font-semibold ${person.color}`}>{person.initials}</span>
}
export function ProjectBoard(){
  const {t}=useI18n();
  const [cards,setCards]=useState(initial);
  const board=useRef<HTMLDivElement>(null);
  const moveFocus=useRef<number|null>(null);
  useLayoutEffect(()=>{
    if(moveFocus.current===null)return;
    board.current?.querySelector<HTMLElement>(`[data-board-card="${moveFocus.current}"] [role="combobox"]`)?.focus();
    moveFocus.current=null;
  },[cards]);
  const [owner,setOwner]=useState("all");
  const [adding,setAdding]=useState(false);
  const [title,setTitle]=useState("");
  const [newOwner,setNewOwner]=useState("mila");
  const labels:Record<Status,string>={todo:t("待处理","To do"),doing:t("进行中","In progress"),done:t("已完成","Done")};
  const options=COLUMNS.map(value=>({value,label:labels[value]}));
  const visible=cards.filter(c=>owner==="all"||c.owner===owner);
  const done=visible.filter(c=>c.status==="done").length;
  const percent=visible.length?Math.round(done/visible.length*100):0;
  const move=(id:number,status:Status)=>{moveFocus.current=id;setCards(prev=>prev.map(c=>c.id===id?{...c,status}:c));};
  const add=()=>{
    const text=title.trim();if(!text)return;
    setCards(prev=>[...prev,{id:Math.max(0,...prev.map(c=>c.id))+1,title:[text,text],owner:newOwner,status:"todo",priority:"normal"}]);
    setOwner("all");setTitle("");setAdding(false);
  }
  return <div className="min-w-0 rounded-b-2xl bg-slate-50 p-3 @lg:p-5">
    <header className="flex flex-wrap items-center justify-between gap-3">
      <div><div className="text-xs font-medium text-slate-500">{t("社区活动","Community event")}</div><h3 className="mt-1 text-xl font-bold tracking-tight">{t("周末市集筹备","Weekend market")}</h3></div>
      <div className="flex items-center gap-3">
        <div className="flex -space-x-1.5" aria-label={t("筹备成员","Planning team")}>{PEOPLE.map(p=><span key={p.id} className="rounded-full ring-2 ring-slate-50"><Avatar owner={p.id}/></span>)}</div>
        <button type="button" onClick={()=>setAdding(v=>!v)} aria-expanded={adding} className={primary}><Plus size={14}/>{t("新建事项","New item")}</button>
      </div>
    </header>
    <div className="mt-4 flex flex-wrap items-center gap-3 border-y border-slate-200 py-3">
      <div className="w-[148px]"><StyledSelect label={t("负责人筛选","Assignee filter")} value={owner} onChange={setOwner} options={[{value:"all",label:t("全部成员","All members")},...PEOPLE.map(p=>({value:p.id,label:p.name}))]}/></div>
      <div className="min-w-[100px] flex-1" aria-live="polite"><div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-600"><span>{t("完成进度","Progress")}</span><span className="tabular-nums">{done}/{visible.length}</span></div><div role="progressbar" aria-label={t("完成进度","Progress")} aria-valuenow={percent} className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-emerald-600 motion-safe:transition-[width] motion-safe:duration-200" style={{width:percent+"%"}}/></div></div>
    </div>
    {adding&&<form onSubmit={e=>{e.preventDefault();add();}} className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-white p-3">
      <div className="min-w-0 flex-1 basis-40"><input autoFocus value={title} maxLength={70} onChange={e=>setTitle(e.target.value)} aria-label={t("事项名称","Item title")} placeholder={t("事项名称","Item title")} className={field}/></div>
      <div className="w-[98px]"><StyledSelect label={t("指定负责人","Assign owner")} value={newOwner} onChange={setNewOwner} options={PEOPLE.map(p=>({value:p.id,label:p.name}))}/></div>
      <button className={primary} disabled={!title.trim()}>{t("添加","Add")}</button><button type="button" className={button} onClick={()=>{setAdding(false);setTitle("");}}>{t("取消","Cancel")}</button>
    </form>}
    <div ref={board} className="mt-4 grid min-w-0 gap-3 @xl:grid-cols-3">
      {COLUMNS.map((column,index)=>{const items=visible.filter(c=>c.status===column);return <section key={column} className="min-w-0 rounded-xl bg-slate-200/55 p-2.5" data-board-column={column}>
        <h4 className="flex items-center gap-2 px-1 pb-2.5 text-sm font-semibold text-slate-800"><span className={`size-2 rounded-full ${index===0?"bg-slate-400":index===1?"bg-sky-500":"bg-emerald-600"}`}/>{labels[column]}<span className="ml-auto rounded-full bg-white/80 px-2 text-xs font-medium tabular-nums text-slate-600">{items.length}</span></h4>
        <div className="space-y-2">
          {items.map(card=><article key={card.id} data-board-card={card.id} className="min-w-0 rounded-lg bg-white p-3 shadow-[0_1px_4px_#0f172a13]">
            <h5 className="break-words text-sm font-semibold leading-snug">{t(card.title[0], card.title[1])}</h5>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className={`rounded px-1.5 py-0.5 text-[11px] ${card.priority==="high"?"bg-amber-100 text-amber-900":"bg-slate-100 text-slate-600"}`}>{card.priority==="high"?t("高优先级","High priority"):t("普通","Normal")}</span>
              <Avatar owner={card.owner}/><div className="ml-auto w-[78px]"><StyledSelect compact triggerText={t("移动","Move")} label={t("移动事项","Move item")+" "+t(card.title[0], card.title[1])} value={card.status} onChange={value=>move(card.id,value as Status)} options={options}/></div>
            </div>
          </article>)}
          {!items.length&&<p className="rounded-lg border border-dashed border-slate-300 p-4 text-center text-xs text-slate-500">{t("暂无事项","No items")}</p>}
        </div>
      </section>})}
    </div>
  </div>
}
