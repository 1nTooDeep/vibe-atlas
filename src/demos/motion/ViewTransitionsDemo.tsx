import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { useI18n } from "../../i18n";

const CARDS = [
  { id: "vt-a", color: "bg-sky-500", zh: "边缘函数", en: "Edge Functions", descZh: "在离用户最近的节点执行，冷启动 <5ms。", descEn: "Runs at the node closest to users, cold starts <5ms." },
  { id: "vt-b", color: "bg-indigo-500", zh: "向量检索", en: "Vector Search", descZh: "十亿级向量的毫秒级近似最近邻。", descEn: "Millisecond ANN over a billion vectors." },
  { id: "vt-c", color: "bg-rose-500", zh: "实时订阅", en: "Realtime", descZh: "数据库变更直接推送到客户端。", descEn: "Database changes pushed straight to clients." },
];

/** View Transitions —— layoutId 共享元素：列表卡片『长成』详情主角 */
export default function ViewTransitionsDemo() {
  const { t } = useI18n();
  const [open, setOpen] = useState<string | null>(null);
  const active = CARDS.find((c) => c.id === open);

  return (
    <div className="absolute inset-0 bg-slate-50 p-4 pb-10 pt-11">
      <AnimatePresence mode="popLayout">
        {!active ? (
          <motion.div key="grid" className="grid h-full grid-cols-3 gap-2.5" exit={{ opacity: 0 }} transition={{ duration: 0.12 }}>
            {CARDS.map((c) => (
              <button key={c.id} onClick={() => setOpen(c.id)} className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-sm transition hover:shadow-md">
                <motion.div layoutId={c.id} className={`h-14 w-full ${c.color}`} transition={{ type: "spring", stiffness: 300, damping: 30 }} />
                <span className="px-2 py-1.5 text-[10px] font-bold text-slate-700">{t(c.zh, c.en)}</span>
              </button>
            ))}
          </motion.div>
        ) : (
          <motion.div key="detail" className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
            <motion.div layoutId={active.id} className={`relative h-20 w-full shrink-0 ${active.color}`} transition={{ type: "spring", stiffness: 300, damping: 30 }}>
              <button
                onClick={() => setOpen(null)}
                className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/25 px-2 py-1 text-[9px] font-medium text-white backdrop-blur-sm transition hover:bg-black/40"
              >
                <ArrowLeft size={9} /> {t("返回", "Back")}
              </button>
            </motion.div>
            <motion.div className="p-3" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12, duration: 0.18 }}>
              <div className="text-sm font-black text-slate-900">{t(active.zh, active.en)}</div>
              <p className="mt-1 text-[10px] leading-relaxed text-slate-500">{t(active.descZh, active.descEn)}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
