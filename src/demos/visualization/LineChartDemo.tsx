import { useState } from "react";
import { useI18n } from "../../i18n";
import { ChartFrame, PointSelect, Segments } from "./ChartFrame";

const DATA = [48, 51, 64, 59, 74, 69, 83, 73, 88, 82, 92, 95, 87, 98];
const x = (i: number, count: number) => 38 + i * 310 / (count - 1);
const y = (v: number) => 112 - v * 0.9;

export default function LineChartDemo() {
  const { t } = useI18n();
  const [range, setRange] = useState<"7d" | "14d">("7d");
  const [selected, setSelected] = useState(6);
  const data = range === "7d" ? DATA.slice(7) : DATA;
  const startDay = range === "7d" ? 8 : 1;
  const date = (i: number) => `12/${startDay + i}`;
  const point = (i: number) => `${x(i, data.length)},${y(data[i])}`;
  const path = data.map((_, i) => point(i)).join(" ");
  return <ChartFrame title={t("请求吞吐量", "Request throughput")} subtitle={t("每日平均 · req/s", "Daily average · req/s")}
    controls={<Segments label={t("时间范围", "Time range")} items={[{value:"7d",label:t("近 7 天","7 days")},{value:"14d",label:t("近 14 天","14 days")}]} selected={range} onChange={v=>{setRange(v);setSelected(v==="7d"?6:13);}}/>}
    detail={<><strong className="font-semibold text-slate-800">{date(selected)} · {data[selected]} req/s</strong><span className="ml-2">{selected === 0 ? t("所选范围的第一天","First day in range") : t("较前一天","vs. prior day") + ` ${data[selected]-data[selected-1]>=0?"+":""}${data[selected]-data[selected-1]} req/s`}</span></>}>
    <svg viewBox="0 0 360 136" className="mx-auto max-h-[clamp(165px,32cqw,280px)] w-full max-w-[700px] text-[10px]" role="img" aria-label={t("请求吞吐量折线图，使用下方控件查看具体日期","Line chart of throughput. Select a date below to inspect exact values.")}>
      {[0,25,50,75,100].map(v=><g key={v}><line x1="38" x2="348" y1={y(v)} y2={y(v)} stroke="#e2e8f0" strokeDasharray={v===0?"0":"3 3"}/><text x="30" y={y(v)+3} fill="#64748b" textAnchor="end">{v}</text></g>)}
      <polygon points={`38,112 ${path} 348,112`} fill="#ccfbf1" fillOpacity=".65"/>
      <polyline points={path} stroke="#0f766e" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" fill="none"/>
      <line x1={x(selected,data.length)} x2={x(selected,data.length)} y1="13" y2="112" stroke="#0f766e" strokeDasharray="3 3"/>
      {data.map((v,i)=><g key={i} onClick={()=>setSelected(i)} className="cursor-pointer">
        <circle cx={x(i,data.length)} cy={y(v)} r="11" fill="transparent"/>
        <circle cx={x(i,data.length)} cy={y(v)} r={i===selected?4.5:2.5} fill={i===selected?"#0f766e":"white"} stroke="#0f766e" strokeWidth="1.5"/>
        {(i===0 || i===data.length-1 || i===Math.floor((data.length-1)/2))&&<text x={x(i,data.length)} y="126" textAnchor={i===0?"start":i===data.length-1?"end":"middle"} fill="#64748b">{date(i)}</text>}
      </g>)}
      <text x={Math.min(330,Math.max(54,x(selected,data.length)))} y={Math.max(12,y(data[selected])-9)} fontWeight="bold" fill="#115e59" textAnchor="middle">{data[selected]}</text>
    </svg>
    <PointSelect label={t("查看日期","Inspect date")} options={data.map((v,i)=>`${date(i)} · ${v} req/s`)} selected={selected} onChange={setSelected}/>
  </ChartFrame>;
}
