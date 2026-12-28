import { useState } from "react";
import { Activity, RefreshCcw, SlidersHorizontal, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useI18n } from "../../i18n";
import { Segments } from "./ChartFrame";
import { StyledSelect } from "../components/StyledSelect";
import { useChartMotion } from "./ChartMotion";

const SERVICES = {
  gateway: [48,51,64,59,74,69,83,73,88,82,92,95,87,98],
  worker: [27,29,32,43,38,45,41,55,46,58,52,62,64,61],
  archive: [12,16,14,19,null,null,null,null,null,null,null,null,null,null],
} as const;

type Service = "all" | keyof typeof SERVICES;
type Range = "7d" | "14d";
const dates = Array.from({length:14},(_,i)=>"12/"+(i+1));
const Y = (value: number) => 119 - value / 200 * 96;

export default function FilteredDashboardDemo() {
  const { t } = useI18n();
  const { reduced, transition } = useChartMotion();
  const [range,setRange] = useState<Range>("7d");
  const [service,setService] = useState<Service>("all");
  const serviceLabels: Record<Service,string> = {all:t("全部服务","All services"), gateway:t("API 网关","API gateway"),worker:t("任务执行器","Worker"), archive:t("归档服务","Archive")};
  const start = range === "7d" ? 7 : 0;
  const rows = dates.slice(start).map((date,i)=>{
    const index = start+i;
    const observations = service==="all" ? Object.values(SERVICES).map(series=>series[index]).filter(value=>value!==null) : [SERVICES[service][index]].filter(value=>value!==null);
    return { date, value: observations.length ? observations.reduce((sum,value)=>sum+value,0) : null };
  });
  const valid = rows.flatMap(row=>row.value===null?[]:[row.value]);
  const average = valid.length ? Math.round(valid.reduce((sum,value)=>sum+value,0)/valid.length) : null;
  const peak = valid.length ? Math.max(...valid) : null;
  const x = (i:number)=>42+i*300/(rows.length-1);
  const path=rows.reduce<{d:string; last:boolean}>((state,row,i)=>row.value===null?{...state,last:false}:{d:state.d+(state.last?" L ":" M ")+x(i)+" "+Y(row.value),last:true},{d:"",last:false}).d;
  const ticks = [0,Math.floor((rows.length-1)/2),rows.length-1];
  const active = range!=="7d" || service!=="all";
  const key=range+":"+service;
  const reset=()=>{setRange("7d");setService("all")};

  return <div className="h-full overflow-y-auto px-2 pb-3 pt-8 sm:px-5">
    <section className="mx-auto w-full max-w-4xl rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-3 py-3 sm:px-5">
        <div className="min-w-0"><p className="flex items-center gap-1.5 text-[10px] font-semibold text-teal-700"><Activity size={13} aria-hidden/>{t("示例 · 运行监控","Sample · Operations")}</p><h3 className="mt-1 text-base font-semibold text-slate-900">{t("服务运行概览","Service overview")}</h3></div>
        <button type="button" onClick={reset} aria-label={t("重置筛选","Reset filters")}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-sky-600"><RefreshCcw size={14} aria-hidden/>{t("重置","Reset")}</button>
      </header>
      <div className="px-3 py-3 sm:px-5">
        <div className="grid min-w-0 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 @min-[700px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.72fr)]">
          <div className="min-w-0">
            <span className="mb-1.5 flex items-center gap-1 text-[10px] font-semibold text-slate-600"><SlidersHorizontal size={12} aria-hidden/>{t("时间范围","Time range")}</span>
            <Segments label={t("时间范围","Time range")} items={[{value:"7d",label:t("近 7 天","7 days")},{value:"14d",label:t("近 14 天","14 days")}]} selected={range} onChange={setRange}/>
          </div>
          <div className="relative z-10 min-w-0">
            <span className="mb-1.5 block text-[10px] font-semibold text-slate-600">{t("服务维度","Service")}</span>
            <StyledSelect label={t("服务维度","Service")} value={service} onChange={value=>setService(value as Service)} options={Object.entries(serviceLabels).map(([value,label])=>({value,label}))}/>
          </div>
          <div className="flex flex-wrap items-center content-center gap-1.5 text-[10px] text-slate-600">
            <span>{t("当前条件","Filters")}:</span><span className="rounded-full border border-slate-200 bg-white px-2 py-1 tabular-nums">{rows[0].date}–{rows[rows.length-1].date}</span>
            <span className="rounded-full border border-slate-200 bg-white px-2 py-1">{serviceLabels[service]}</span>
            {active && <span className="text-teal-700">{t("已应用","Applied")}</span>}
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5" aria-live="polite">
          {[
            {label:t("日均吞吐","Avg. throughput"), value:average,unit:"req/s"},
            {label:t("峰值吞吐","Peak throughput"),value:peak,unit:"req/s"},
            {label:t("有数据天数","Days with data"),value:valid.length,unit:"/"+rows.length},
          ].map(metric=><div key={metric.label} className="min-w-0 rounded-xl border border-slate-200 p-2 sm:p-3">
            <p className="text-[10px] leading-tight text-slate-500">{metric.label}</p>
            <p className="mt-1.5 text-lg font-semibold leading-tight tabular-nums text-slate-900 sm:text-2xl">{metric.value??"—"}</p>
            <p className="text-[10px] text-slate-500">{metric.unit}</p>
          </div>)}
        </div>
        <div className="relative mt-3 rounded-xl border border-slate-200 p-2.5 sm:p-3">
          <div className="flex flex-wrap items-center justify-between gap-1 pb-2">
            <h4 className="flex items-center gap-1.5 text-xs font-semibold text-slate-800"><TrendingUp size={14} aria-hidden className="text-teal-700"/>{t("每日吞吐趋势","Daily throughput")}</h4>
            <span className="flex items-center gap-1 text-[10px] text-slate-500"><span className="size-2.5 rounded-full bg-teal-600"/>{t("请求/秒","req/s")}</span>
          </div>
          <div className="relative mx-auto w-full max-w-[500px]">
            <svg viewBox="0 0 360 143" className="block h-auto w-full text-[10px]" role="img" aria-label={valid.length?t("筛选后的吞吐趋势，缺失数据不连线","Filtered throughput trend; gaps are missing data"):t("筛选条件下无数据","No data for these filters")}>
              {[0,50,100,150,200].map(v=><g key={v}><line x1="42" x2="342" y1={Y(v)} y2={Y(v)} stroke="#e2e8f0" strokeDasharray={v===0?"0":"3 4"}/><text x="35" y={Y(v)+3} textAnchor="end" fill="#64748b">{v}</text></g>)}
              <motion.g key={key} initial={reduced?false:{opacity:.3}} animate={{opacity:1}} transition={transition}>
                {valid.length>0 && <path data-dashboard-series d={path} fill="none" stroke="#0f766e" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round"/>}
                {rows.map((row,i)=>row.value!==null?<circle key={row.date} cx={x(i)} cy={Y(row.value)} r="3" fill="#fff" stroke="#0f766e" strokeWidth="1.5"/>:null)}
                {ticks.map(i=><text key={rows[i].date} x={x(i)} y="135" textAnchor={i===0?"start":i===rows.length-1?"end":"middle"} fill="#64748b">{rows[i].date}</text>)}
              </motion.g>
            </svg>
            {!valid.length&&<div className="pointer-events-none absolute inset-x-8 inset-y-6 grid place-items-center"><span className="rounded-lg border border-dashed border-slate-300 bg-white/95 px-3 py-2 text-center text-xs font-semibold text-slate-600 shadow-sm">{t("无匹配数据","No matching data")}</span></div>}
          </div>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-500">{t("固定 0–200 刻度 · 全部服务仅合计已有观测 · 缺失不计入均值","Fixed 0–200 scale · all services sums available observations · gaps excluded from average")}</p>
        </div>
      </div>
      <footer className="min-h-12 rounded-b-2xl border-t border-slate-100 bg-slate-50 px-3 py-3 text-xs leading-relaxed text-slate-600 sm:px-5" aria-live="polite">
        {valid.length?t(`筛选后 ${valid.length}/${rows.length} 天有数据；指标与折线使用同一结果。`,`${valid.length}/${rows.length} days have observations; metrics and chart share the same result.`):t("当前条件暂无数据。试试近 14 天，或重置筛选。","No data for this selection. Try 14 days or reset filters.")}
      </footer>
    </section>
  </div>;
}
