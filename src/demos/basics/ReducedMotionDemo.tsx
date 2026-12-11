import { useState } from "react";
import { motion } from "motion/react";
import { useI18n } from "../../i18n";

/** Reduced Motion —— 模拟系统开关：弹跳位移 vs 温和淡入 */
export default function ReducedMotionDemo() {
  const { t } = useI18n();
  const [reduce, setReduce] = useState(false);
  const [run, setRun] = useState(0);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white p-4 pb-10 pt-11">
      <button
        role="switch"
        aria-checked={reduce}
        onClick={() => { setReduce((r) => !r); setRun((x) => x + 1); }}
        className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-medium transition ${
          reduce ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-slate-200 text-slate-500 hover:border-slate-300"
        }`}
      >
        <span className={`relative h-3.5 w-6 rounded-full transition-colors ${reduce ? "bg-emerald-500" : "bg-slate-300"}`}>
          <span className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-white shadow transition-all ${reduce ? "left-3" : "left-0.5"}`} />
        </span>
        {t("系统：减弱动态效果", "OS: reduce motion")}
      </button>

      <div className="flex h-20 w-full max-w-[250px] items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-slate-50">
        {/* 弹跳球：reduce 时静止 */}
        <motion.div
          key={`ball-${run}-${reduce}`}
          className="h-6 w-6 rounded-full bg-sky-500"
          animate={reduce ? { y: 0 } : { y: [0, -22, 0] }}
          transition={reduce ? { duration: 0 } : { duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* 入场卡：reduce 时只淡入 */}
        <motion.div
          key={`card-${run}-${reduce}`}
          className="w-24 rounded-xl border border-slate-200 bg-white p-2 shadow-sm"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: reduce ? 0.2 : 0.5, type: reduce ? "tween" : "spring", stiffness: 260, damping: 18 }}
        >
          <div className="h-1.5 w-12 rounded bg-slate-200" />
          <div className="mt-1 h-1.5 w-16 rounded bg-slate-100" />
          <div className="mt-1 h-1.5 w-10 rounded bg-slate-100" />
        </motion.div>
      </div>

      <p className="text-center text-[9px] leading-relaxed text-slate-400">
        {reduce
          ? t("位移停了，淡入还在——状态依然可读", "Movement stopped, fade stays — states still readable")
          : t("弹跳 + 位移入场：对前庭敏感用户是负担", "Bounce + slide entrance: a burden for vestibular-sensitive users")}
      </p>
    </div>
  );
}
