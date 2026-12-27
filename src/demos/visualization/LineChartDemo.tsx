import { useId, useState } from "react";
import { motion } from "motion/react";
import { useI18n } from "../../i18n";
import { ChartFrame, PointSelect, Segments } from "./ChartFrame";
import { useChartMotion } from "./ChartMotion";

const DATA = [48, 51, 64, 59, 74, 69, 83, 73, 88, 82, 92, 95, 87, 98];
const y = (v: number) => 112 - v * 0.9;
const date = (i: number) => "12/" + (i + 1);

export default function LineChartDemo() {
  const { t } = useI18n();
  const { transition } = useChartMotion();
  const curveClip = useId();
  const pointClip = useId();
  const [range, setRange] = useState<"7d" | "14d">("7d");
  const [selected, setSelected] = useState(13);
  const start = range === "7d" ? 7 : 0;
  const data = DATA.slice(start);
  // All dates retain their identity across zoom levels. Clip dates outside the window.
  const x = (i: number) => 38 + (i - start) * 310 / (13 - start);
  const path = DATA.map((v, i) => (i === 0 ? "M " : "L ") + x(i) + " " + y(v)).join(" ");
  const area = path + " L " + x(13) + " 112 L " + x(0) + " 112 Z";
  const setWindow = (v: "7d" | "14d") => {
    setRange(v);
    if (v === "7d" && selected < 7) setSelected(13);
  };
  const ticks = [start, start + Math.floor((13 - start) / 2), 13];
  return <ChartFrame title={t("请求吞吐量", "Request throughput")} subtitle={t("每日平均 · req/s", "Daily average · req/s")}
    controls={<Segments label={t("时间范围", "Time range")} items={[{value:"7d",label:t("近 7 天","7 days")},{value:"14d",label:t("近 14 天","14 days")}]} selected={range} onChange={setWindow}/>}
    detail={<><strong className="font-semibold text-slate-800">{date(selected)} · {DATA[selected]} req/s</strong><span className="ml-2">{selected === start ? t("所选范围的第一天","First day in range") : t("较前一天","vs. prior day") + " " + (DATA[selected]-DATA[selected-1]>=0?"+":"") + (DATA[selected]-DATA[selected-1]) + " req/s"}</span></>}>
    <svg viewBox="0 0 360 136" className="mx-auto max-h-[clamp(165px,32cqw,280px)] w-full max-w-[700px] text-[10px]" role="img" aria-label={t("请求吞吐量折线图，使用下方控件查看具体日期","Line chart of throughput. Select a date below to inspect exact values.")}>
      <defs>
        <clipPath id={curveClip}><rect x="38" y="10" width="310" height="103"/></clipPath>
        <clipPath id={pointClip}><rect x="32" y="10" width="322" height="108"/></clipPath>
      </defs>
      {[0,25,50,75,100].map(v=><g key={v}><line x1="38" x2="348" y1={y(v)} y2={y(v)} stroke="#e2e8f0" strokeDasharray={v===0?"0":"3 3"}/><text x="30" y={y(v)+3} fill="#64748b" textAnchor="end">{v}</text></g>)}
      <g clipPath={"url(#"+curveClip+")"}>
        <motion.path data-chart-motion="area" initial={false} animate={{d:area}} transition={transition} fill="#ccfbf1" fillOpacity=".65"/>
        <motion.path data-chart-motion="line" initial={false} animate={{d:path}} transition={transition} stroke="#0f766e" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" fill="none"/>
        <motion.line initial={false} animate={{x1:x(selected),x2:x(selected)}} transition={transition} y1="13" y2="112" stroke="#0f766e" strokeDasharray="3 3"/>
      </g>
      <g clipPath={"url(#"+pointClip+")"}>
        {DATA.map((v,i)=><g key={i} onClick={()=>{if(i>=start)setSelected(i)}} className={i>=start?"cursor-pointer":""} pointerEvents={i>=start?"auto":"none"}>
          <motion.circle initial={false} animate={{cx:x(i)}} transition={transition} cy={y(v)} r="11" fill="transparent"/>
          <motion.circle initial={false} animate={{cx:x(i),r:i===selected?4.5:2.5,fill:i===selected?"#0f766e":"#ffffff"}} transition={transition} cy={y(v)} stroke="#0f766e" strokeWidth="1.5"/>
        </g>)}
      </g>
      {ticks.map(i=><text key={i} x={x(i)} y="126" textAnchor={i===start?"start":i===13?"end":"middle"} fill="#64748b">{date(i)}</text>)}
      <text x={Math.min(330,Math.max(54,x(selected)))} y={Math.max(12,y(DATA[selected])-9)} fontWeight="bold" fill="#115e59" textAnchor="middle">{DATA[selected]}</text>
    </svg>
    <PointSelect label={t("查看日期","Inspect date")} options={data.map((v,i)=>date(start+i)+" · "+v+" req/s")} selected={selected-start} onChange={i=>setSelected(start+i)}/>
  </ChartFrame>;
}
