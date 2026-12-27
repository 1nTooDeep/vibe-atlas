import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FileText, Eye, EyeOff } from "lucide-react";
import { useI18n } from "../../i18n";
import { button, frame, panel, primary } from "./TransitionDemoShell";

type Effect = "fade" | "slide" | "scale";

export default function EnterExitTransitionDemo() {
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const [effect, setEffect] = useState<Effect>("slide");
  const [visible, setVisible] = useState(true);
  const [duration, setDuration] = useState(300);
  const hidden = reduced ? { opacity: 1, y: 0, scale: 1 } : {
    opacity: 0, y: effect === "slide" ? 20 : 0, scale: effect === "scale" ? 0.92 : 1
  };
  const labels: Record<Effect,string> = { fade: t("淡入淡出", "Fade"), slide: t("滑入滑出", "Slide"), scale: t("缩放", "Scale") };
  const detail = effect === "fade" ? "opacity: 0 ↔ 1" : effect === "slide" ? "opacity + translateY(20px)" : "opacity + scale(0.92)";
  return <div className={frame}>
    <section className={panel} aria-label={t("入场和退场过渡示例", "Enter and exit transition demo")}>
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
        <div className="flex flex-wrap gap-1" role="group" aria-label={t("过渡类型","Transition type")}>
          {(["fade","slide","scale"] as const).map(mode => <button key={mode} type="button" className={button} aria-pressed={effect===mode} onClick={()=>setEffect(mode)}>{labels[mode]}</button>)}
        </div>
        <button type="button" className={primary} aria-expanded={visible} onClick={()=>setVisible(value=>!value)}>{visible?<EyeOff size={14}/>:<Eye size={14}/>} {visible?t("隐藏","Hide"):t("显示","Show")}</button>
      </header>
      <div className="mx-3 my-3 grid min-h-[126px] place-items-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-3">
        <AnimatePresence initial={false} mode="wait">
          {visible&&<motion.div key="notification" data-motion-sample="enter-exit"
            initial={hidden} animate={{opacity:1,y:0,scale:1}} exit={hidden}
            transition={{duration:reduced?0:duration/1000,ease:"easeInOut"}}
            className="flex w-full max-w-[280px] items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-4 shadow-sm">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-sky-100 text-sky-800"><FileText size={20}/></span>
            <div className="min-w-0"><p className="text-sm font-semibold text-slate-900">{t("发布说明","Release notes")}</p><p className="text-xs text-slate-500">{t("新版本已准备就绪。","The new version is ready.")}</p></div>
          </motion.div>}
        </AnimatePresence>
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-3 py-2">
        <div className="flex flex-wrap gap-1" role="group" aria-label={t("持续时间","Duration")}>
          {[180,300,600].map(ms=><button key={ms} type="button" className={button} aria-pressed={duration===ms} onClick={()=>setDuration(ms)}>{ms} ms</button>)}
        </div>
        <span className="text-[11px] text-slate-500 font-mono">{reduced?t("系统：无动效","OS: no motion"):detail}</span>
      </footer>
    </section>
  </div>;
}
