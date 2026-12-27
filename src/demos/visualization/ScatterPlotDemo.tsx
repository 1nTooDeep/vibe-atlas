import { useState } from "react";
import { motion } from "motion/react";
import { useChartMotion } from "./ChartMotion";
import { useI18n } from "../../i18n";
import { ChartFrame, PointSelect } from "./ChartFrame";

const POINTS = [{x:12,y:27},{x:25,y:31},{x:34,y:41},{x:43,y:47},{x:49,y:86},{x:54,y:50},{x:65,y:63},{x:75,y:61},{x:84,y:76}];
const px=(x:number)=>38+x*2.58, py=(y:number)=>114-y*.95;

export default function ScatterPlotDemo(){
  const {t}=useI18n();
  const {transition}=useChartMotion();
  const [selected,setSelected]=useState(4);
  const p=POINTS[selected];
  return <ChartFrame title={t("CPU 与响应延迟","CPU vs. response latency")} subtitle={t("每个点是一分钟观测","One point per minute")}
    detail={<><strong className="text-slate-800">CPU {p.x}% · {p.y} ms</strong><span className="ml-2">{selected===4?t("候选异常点，需进一步排查","Potential outlier; investigate further"):t("相关不代表因果","Correlation is not causation")}</span></>}>
    <svg viewBox="0 0 320 144" className="mx-auto max-h-[clamp(165px,32cqw,280px)] w-full max-w-[640px] text-[10px]" role="img" aria-label={t("CPU 使用率与延迟的散点图，使用下方选择器查看观测点","Scatter plot of CPU utilization and latency. Use the selector below to inspect a point.")}>
      {[0,25,50,75,100].map(v=><g key={v}><line x1="38" x2="296" y1={py(v)} y2={py(v)} stroke="#e2e8f0" strokeDasharray={v===0?"0":"3 3"}/><line y1="19" y2="114" x1={px(v)} x2={px(v)} stroke="#e2e8f0" strokeDasharray={v===0?"0":"3 3"}/><text x="30" y={py(v)+3} fill="#64748b" textAnchor="end">{v}</text><text x={px(v)} y="128" textAnchor="middle" fill="#64748b">{v}</text></g>)}
      <text x="38" y="10" fill="#475569">{t("延迟 (ms)","Latency (ms)")}</text>
      <text x="296" y="142" textAnchor="end" fill="#475569">CPU (%)</text>
      {POINTS.map((point,i)=><g key={i} onClick={()=>setSelected(i)} className="cursor-pointer">
        <circle cx={px(point.x)} cy={py(point.y)} r="12" fill="transparent"/>
        <motion.circle data-chart-motion="scatter-focus" initial={false} animate={{opacity:i===selected?1:0,r:i===selected?8:5}} transition={transition} cx={px(point.x)} cy={py(point.y)} fill="none" stroke="#0f172a" strokeDasharray="3 2" pointerEvents="none"/>
        <motion.circle initial={false} animate={{r:i===selected?4.5:3.5,fill:i===selected?"#0f766e":"#5eead4"}} transition={transition} cx={px(point.x)} cy={py(point.y)} stroke="#0f766e" strokeWidth="1"/>
      </g>)}
    </svg>
    <PointSelect label={t("观测点","Observation")} options={POINTS.map((point,i)=>`#${i+1} · CPU ${point.x}% / ${point.y} ms`)} selected={selected} onChange={setSelected}/>
  </ChartFrame>;
}
