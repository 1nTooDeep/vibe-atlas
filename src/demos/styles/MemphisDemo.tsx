import { useState } from "react";
import { motion } from "motion/react";
import { Shuffle } from "lucide-react";
import { useI18n } from "../../i18n";

type Shape = { kind: "tri" | "ring" | "dot" | "squiggle"; x: number; y: number; r: number; c: string };

const COLORS = ["#f472b6", "#fbbf24", "#34d399", "#60a5fa"];
const KINDS: Shape["kind"][] = ["tri", "ring", "dot", "squiggle"];

const scatter = (): Shape[] =>
  Array.from({ length: 12 }, (_, i) => ({
    kind: KINDS[i % 4],
    x: 6 + Math.random() * 84,
    y: 8 + Math.random() * 74,
    r: -40 + Math.random() * 80,
    c: COLORS[i % 4],
  }));

/** Memphis —— 几何纸屑散点：摇一摇重新撒，spring 归位 */
export default function MemphisDemo() {
  const { t } = useI18n();
  const [shapes, setShapes] = useState<Shape[]>(scatter);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#fdf2f8] pb-10 pt-11">
      {shapes.map((s, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute"
          animate={{ left: `${s.x}%`, top: `${s.y}%`, rotate: s.r }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
        >
          {s.kind === "tri" && (
            <div style={{ width: 0, height: 0, borderLeft: "9px solid transparent", borderRight: "9px solid transparent", borderBottom: `16px solid ${s.c}` }} />
          )}
          {s.kind === "ring" && (
            <div className="h-5 w-5 rounded-full border-[3px]" style={{ borderColor: s.c }} />
          )}
          {s.kind === "dot" && (
            <div className="h-3 w-3 rounded-full" style={{ background: s.c }} />
          )}
          {s.kind === "squiggle" && (
            <svg width="26" height="10" viewBox="0 0 26 10" fill="none">
              <path d="M1 5 Q 4 1, 7 5 T 13 5 T 19 5 T 25 5" stroke={s.c} strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          )}
        </motion.div>
      ))}
      {/* 中央内容：形状不压文字 */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white/90 px-5 py-3 text-center shadow-sm">
        <div className="text-sm font-black text-slate-800">{t("创意工作坊", "Creative Workshop")}</div>
        <div className="mt-0.5 text-[9px] text-slate-400">{t("规则就是没有规则", "The rule is no rules")}</div>
      </div>
      <button
        onClick={() => setShapes(scatter())}
        className="absolute bottom-11 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1.5 text-[10px] font-medium text-white transition hover:bg-slate-700"
      >
        <Shuffle size={11} /> {t("摇一摇", "Shake")}
      </button>
    </div>
  );
}
