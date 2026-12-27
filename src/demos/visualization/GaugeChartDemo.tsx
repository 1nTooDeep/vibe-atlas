import { useState } from "react";
import { useI18n } from "../../i18n";
import { ChartFrame, Segments } from "./ChartFrame";

const LEVELS={normal:38,warning:74,critical:92} as const;
const arcPoint=(v:number)=>({x:120-86*Math.cos(v*Math.PI/100),y:106-86*Math.sin(v*Math.PI/100)});
const arc=(start:number,end:number)=>{const a=arcPoint(start),b=arcPoint(end);return `M ${a.x} ${a.y} A 86 86 0 0 1 ${b.x} ${b.y}`;};
export default function GaugeChartDemo(){
  const {t}=useI18n();
  const [level,setLevel]=useState<keyof typeof LEVELS>("normal");
  const value=LEVELS[level];
  const label=level==="normal"?t("正常","Normal"):level==="warning"?t("预警","Warning"):t("严重","Critical");
  const color=level==="normal"?"#0f766e":level==="warning"?"#92400e":"#b91c1c";
  return <ChartFrame title={t("实时容量使用率","Capacity utilization")} subtitle={t("总容量的百分比","Percent of total capacity")}
    controls={<Segments label={t("模拟状态","Simulated status")} items={[{value:"normal",label:t("正常","Normal")},{value:"warning",label:t("预警","Warning")},{value:"critical",label:t("严重","Critical")}]} selected={level} onChange={setLevel}/>}
    detail={<><strong style={{color}}>{label} · {value}%</strong><span className="ml-2">{t("剩余容量","Capacity remaining")}：{100-value}%</span></>}>
    <svg viewBox="0 0 240 130" className="mx-auto max-h-[clamp(150px,32cqw,240px)] w-full max-w-[450px]" role="img" aria-label={`${value}% · ${label}`}>
      <path d={arc(0,60)} fill="none" stroke="#99f6e4" strokeWidth="14"/>
      <path d={arc(60,85)} fill="none" stroke="#fcd34d" strokeWidth="14"/>
      <path d={arc(85,100)} fill="none" stroke="#fca5a5" strokeWidth="14"/>
      <g data-chart-motion="gauge" className="motion-safe:transition-transform motion-safe:duration-[220ms] motion-safe:ease-out" style={{transformOrigin:"120px 106px",transformBox:"view-box",transform:"rotate("+(value*1.8)+"deg)"}}>
        <circle cx="34" cy="106" r="7" fill={color} stroke="white" strokeWidth="2"/>
      </g>
      <text x="120" y="75" textAnchor="middle" fontSize="23" fontWeight="bold" fill="#0f172a">{value}%</text>
      <text x="120" y="90" textAnchor="middle" fontSize="10" fontWeight="600" fill={color}>{label}</text>
      <text x="32" y="124" textAnchor="middle" fontSize="10" fill="#64748b">0%</text><text x="208" y="124" textAnchor="middle" fontSize="10" fill="#64748b">100%</text>
    </svg>
    <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[10px] text-slate-600">
      <span><span aria-hidden="true" className="mr-1 inline-block size-2.5 rounded bg-teal-300"/>{t("正常","Normal")} &lt;60%</span>
      <span><span aria-hidden="true" className="mr-1 inline-block size-2.5 rounded bg-amber-300"/>{t("预警","Warning")} 60–84%</span>
      <span><span aria-hidden="true" className="mr-1 inline-block size-2.5 rounded bg-red-300"/>{t("严重","Critical")} ≥85%</span>
    </div>
  </ChartFrame>;
}
