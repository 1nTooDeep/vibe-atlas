import { useState } from "react";
import { motion } from "motion/react";
import { useI18n } from "../../i18n";

/** Spring Physics —— 弹簧 vs 匀速对比（layout 动画 + 可切换过渡曲线） */
export default function SpringPhysicsDemo() {
  const { t } = useI18n();
  const [on, setOn] = useState(false);
  const [spring, setSpring] = useState(true);
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-50 p-4">
      <div
        className={`flex h-11 w-56 items-center rounded-full border border-slate-200 bg-white px-1 inset-shadow-2xs ${on ? "justify-end" : "justify-start"}`}
      >
        <motion.button
          layout
          onClick={() => setOn((v) => !v)}
          transition={spring ? { type: "spring", stiffness: 320, damping: 13 } : { duration: 0.45, ease: "linear" }}
          className="grid h-9 w-14 place-items-center rounded-full bg-indigo-500 text-[10px] font-bold text-white shadow-md"
        >
          {on ? "ON" : "OFF"}
        </motion.button>
      </div>
      <div className="flex gap-1 rounded-full bg-white p-1 shadow-sm ring-1 ring-slate-200/70">
        <button
          onClick={() => setSpring(true)}
          className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${spring ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-800"}`}
        >
          {t("弹簧 spring", "Spring")}
        </button>
        <button
          onClick={() => setSpring(false)}
          className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${!spring ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-800"}`}
        >
          {t("匀速 linear", "Linear")}
        </button>
      </div>
      <p className="text-[10px] text-slate-400">{t("点开关对比两种曲线：弹簧会冲过头再弹回来", "Toggle to compare curves: the spring overshoots, then settles back")}</p>
    </div>
  );
}
