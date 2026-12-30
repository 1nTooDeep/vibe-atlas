import { useState } from "react";
import { ArrowUpRight, RotateCcw, TrendingUp } from "lucide-react";
import { useI18n } from "../../i18n";
import { StyledSelect } from "../../demos/components/StyledSelect";
import { button } from "./sceneControls";

const regions = [
  {id:"north", label:["北区","North"], sales:[640,820,730,910,880,1120,1010,960,1220,1080,1300,1160,1420,1380], orders:[13,16,15,20,18,22,21,19,24,23,26,24,29,28]},
  {id:"south", label:["南区","South"], sales:[460,380,520,610,530,720,680,740,660,800,780,880,830,940], orders:[10,8,12,13,11,15,14,15,14,18,16,20,19,21]},
  {id:"west", label:["西区","West"], sales:[220,310,280,360,410,390,480,450,530,500,550,610,650,580], orders:[5,7,6,8,9,8,11,10,12,11,12,14,15,13]},
] as const;
const money=(n:number)=>"$"+Math.round(n).toLocaleString("en-US");
const sum=(a:readonly number[])=>a.reduce((x,y)=>x+y,0);

export function SalesDashboard(){
  const {t}=useI18n();
  const [range,setRange]=useState(7);
  const [region,setRegion]=useState("all");
  const chosen=regions.filter(r=>region==="all"||r.id===region);
  const detail=chosen.map(r=>({...r,total:sum(r.sales.slice(-range)),count:sum(r.orders.slice(-range))}));
  const total=sum(detail.map(r=>r.total)),orders=sum(detail.map(r=>r.count));
  const hasData=chosen.length>0;
  const trend=hasData?Array.from({length:range},(_,i)=>sum(chosen.map(r=>r.sales[14-range+i]))):[];
  const x=(i:number)=>42+i*318/(range-1), y=(value:number)=>128-value/3200*112;
  const path=trend.map((v,i)=>`${i===0?"M":"L"}${x(i)} ${y(v)}`).join(" ");
  const [selected,setSelected]=useState<number|null>(null);
  const activeIndex=selected===null?range-1:Math.min(selected,range-1);
  return <div className="min-w-0 rounded-b-2xl bg-slate-50 p-3 @lg:p-5">
    <header className="flex flex-wrap items-center justify-between gap-3">
      <div><p className="text-xs font-medium text-slate-500">{t("零售分析","Retail analytics")}</p><h3 className="mt-0.5 text-xl font-bold tracking-tight">{t("销售概览","Sales overview")}</h3></div>
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <div role="group" aria-label={t("日期范围","Date range")} className="flex rounded-lg border border-slate-200 bg-white p-0.5">
          {[7,14].map(n=><button key={n} type="button" aria-pressed={range===n} onClick={()=>{setRange(n);setSelected(null);}} className={`min-h-10 rounded-md px-3 text-xs font-medium tabular-nums focus-visible:outline-2 focus-visible:outline-sky-600 ${range===n?"bg-slate-900 text-white":"text-slate-600 hover:bg-slate-100"}`}>{n}{t("天"," days")}</button>)}
        </div>
        <div className="w-[125px]"><StyledSelect label={t("地区筛选","Region filter")} value={region} onChange={v=>{setRegion(v);setSelected(null);}} options={[{value:"all",label:t("全部地区","All regions")},...regions.map(r=>({value:r.id,label:t(r.label[0], r.label[1])})),{value:"new",label:t("新店区","New region")}]}/></div>
        <button type="button" onClick={()=>{setRegion("all");setRange(7);setSelected(null);}} aria-label={t("重置筛选","Reset filters")} className={button+" size-11 px-0"}><RotateCcw size={15}/></button>
      </div>
    </header>
    <div className="mt-4 grid grid-cols-2 gap-2 @sm:grid-cols-3 @lg:gap-3" aria-live="polite">
      {[{label:t("销售额","Revenue"),value:hasData?money(total):"—"},{label:t("订单数","Orders"),value:hasData?orders.toString():"—"},{label:t("客单价","Avg. order"),value:hasData?money(total/orders):"—"}].map((m,i)=><div key={m.label} className="min-w-0 rounded-xl border border-slate-200 bg-white px-2.5 py-3 first:col-span-2 @sm:first:col-span-1 @lg:p-4">
        <p className="text-[11px] text-slate-600 @lg:text-xs">{m.label}</p><p data-metric={i} className="mt-2 text-base font-bold tracking-tight tabular-nums text-slate-900 @lg:text-2xl">{m.value}</p>
      </div>)}
    </div>
    <div className="mt-3 grid min-w-0 gap-3 @2xl:grid-cols-[1.25fr_minmax(0,1fr)]">
      <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 @lg:p-4">
        <div className="flex flex-wrap items-center justify-between gap-1"><h4 className="flex items-center gap-1.5 text-sm font-semibold"><TrendingUp size={15} className="text-teal-700"/>{t("每日销售额","Daily revenue")}</h4>
        {hasData&&<span className="text-xs tabular-nums text-slate-500">06/{String(15-range+activeIndex).padStart(2,"0")} · <span className="font-semibold text-slate-800">{money(trend[activeIndex])}</span></span>}</div>
        <svg viewBox="0 0 382 151" role="group" aria-label={t("筛选后的每日销售趋势","Filtered daily revenue trend")} className="mt-4 block w-full">
          {[0,800,1600,2400,3200].map(v=><g key={v}><line x1="42" x2="360" y1={y(v)} y2={y(v)} stroke="#e2e8f0" strokeDasharray={v===0?"0":"3 4"}/><text x="36" y={y(v)+3} textAnchor="end" className="text-[14px] @lg:text-[10px]" fill="#64748b">{v}</text></g>)}
          {hasData && <g key={range+region} className="motion-safe:animate-[atlas-scene-in_180ms_ease-out]">
            <path d={path+" L360 128 L42 128 Z"} fill="#ccfbf1" opacity=".65"/>
            <path d={path} fill="none" stroke="#0f766e" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round"/>
            {trend.map((v,i)=><g key={i} role="button" tabIndex={0} aria-label={`06/${String(15-range+i).padStart(2,"0")} · ${money(v)}`} aria-pressed={i===activeIndex} className="cursor-pointer focus:outline-none focus-visible:[&>circle]:stroke-[4]" onFocus={()=>setSelected(i)} onPointerEnter={()=>setSelected(i)} onPointerDown={()=>setSelected(i)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setSelected(i);}}}><rect x={x(i)-9} y="5" width="18" height="124" fill="transparent"/><circle cx={x(i)} cy={y(v)} r={i===activeIndex?4:2.5} fill="white" stroke="#0f766e" strokeWidth="1.5"/></g>)}
          </g>}
          {!hasData&&<text x="201" y="78" textAnchor="middle" fontSize="16" fill="#475569">{t("暂无观测数据","No observations")}</text>}
          {[0,Math.floor(range/2),range-1].map(i=><text key={i} x={x(i)} y="146" textAnchor={i===0?"start":i===range-1?"end":"middle"} className="text-[14px] @lg:text-[10px]" fill="#64748b">06/{String(15-range+i).padStart(2,"0")}</text>)}
        </svg>
      </div>
      <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 @lg:p-4">
        <h4 className="flex items-center gap-1.5 text-sm font-semibold"><ArrowUpRight size={15} className="text-teal-700"/>{t("地区明细","Regional breakdown")}</h4>
        <div className="mt-4 overflow-x-auto"><table className="w-full text-left text-xs tabular-nums">
          <thead className="border-b border-slate-200 text-slate-500"><tr><th scope="col" className="pb-2 font-medium">{t("地区","Region")}</th><th scope="col" className="pb-2 text-right font-medium">{t("销售额","Revenue")}</th><th scope="col" className="pb-2 pl-2 text-right font-medium">{t("订单","Orders")}</th></tr></thead>
          <tbody className="divide-y divide-slate-100">{!hasData&&<tr><td colSpan={3} className="py-8 text-center text-slate-500">{t("当前地区暂无记录","No records for this region")}</td></tr>}{detail.map(r=><tr key={r.id}><td className="py-3 pr-1 font-medium">{t(r.label[0], r.label[1])}</td><td className="text-right">{money(r.total)}</td><td className="pl-2 text-right">{r.count}</td></tr>)}</tbody>
          {hasData&&<tfoot className="border-t border-slate-200 font-semibold"><tr><td className="pt-3">{t("合计","Total")}</td><td className="pt-3 text-right">{money(total)}</td><td className="pt-3 pl-2 text-right">{orders}</td></tr></tfoot>}
        </table></div>
      </div>
    </div>
    <style>{'@keyframes atlas-scene-in {from{opacity:.35}to{opacity:1}}'}</style>
  </div>
}
