import { useState } from "react";
import { motion } from "motion/react";
import { RotateCcw, Zap } from "lucide-react";
import { useI18n } from "../../i18n";

const ITEMS = [
  { icon: "⚡", zh: "毫秒级冷启动", en: "Millisecond cold starts" },
  { icon: "🔒", zh: "端到端加密", en: "End-to-end encryption" },
  { icon: "🌍", zh: "全球边缘节点", en: "Global edge network" },
  { icon: "📊", zh: "实时可观测", en: "Real-time observability" },
];

/** Stagger Reveal —— staggerChildren 交错入场，间隔可调感受节奏差异 */
export default function StaggerRevealDemo() {
  const { t } = useI18n();
  const [gap, setGap] = useState(0.06);
  const [run, setRun] = useState(0);

  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-3 bg-white px-5 pb-10 pt-11">
      <motion.ul
        key={run}
        className="space-y-1.5"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: gap } } }}
      >
        {ITEMS.map((it) => (
          <motion.li
            key={it.en}
            variants={{
              hidden: { opacity: 0, y: 14 },
              show: { opacity: 1, y: 0, transition: { duration: 0.24, ease: "easeOut" } },
            }}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
          >
            <span aria-hidden>{it.icon}</span>
            {t(it.zh, it.en)}
          </motion.li>
        ))}
      </motion.ul>
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {[0, 0.06, 0.15].map((g) => (
            <button
              key={g}
              onClick={() => { setGap(g); setRun((r) => r + 1); }}
              className={`rounded-full px-2 py-0.5 font-mono text-[9px] transition ${
                gap === g ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {g === 0 ? "0ms" : `${g * 1000}ms`}
            </button>
          ))}
        </div>
        <button
          onClick={() => setRun((r) => r + 1)}
          className="flex items-center gap-1 rounded-full bg-sky-600 px-2.5 py-1 text-[10px] font-medium text-white transition hover:bg-sky-500"
        >
          <RotateCcw size={10} /> {t("重播", "Replay")}
        </button>
      </div>
      <p className="flex items-center gap-1 text-[9px] text-slate-400">
        <Zap size={9} /> {t("150ms 就显拖沓——节奏是设计出来的", "150ms feels sluggish — rhythm is a design decision")}
      </p>
    </div>
  );
}
