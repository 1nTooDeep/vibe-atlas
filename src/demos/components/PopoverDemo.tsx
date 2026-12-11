import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { useI18n } from "../../i18n";

/** Popover —— 锚定按钮下方的轻浮层（无遮罩，点外部即关） */
export default function PopoverDemo() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <div className="absolute inset-0 bg-white">
      {open && <div className="absolute inset-0" onClick={() => setOpen(false)} />}
      <div className="relative flex h-full items-start justify-center pt-14">
        <div className="relative">
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-slate-700"
          >
            {t("筛选 ⌄", "Filter ⌄")}
          </button>
          <AnimatePresence>
            {open && (
              <motion.div
                key="demo-popover"
                initial={{ opacity: 0, y: -4, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.96 }}
                transition={{ duration: 0.14 }}
                className="absolute left-1/2 top-full z-10 mt-2 w-44 -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-l border-t border-slate-200 bg-white" />
                {[t("状态: 运行中", "Status: running"), t("环境: 生产", "Env: production"), t("时间: 近 7 天", "Last 7 days")].map((f) => (
                  <div key={f} className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] text-slate-600 hover:bg-slate-50">
                    <Check size={11} className="text-sky-500" /> {f}
                  </div>
                ))}
                <div className="mt-1 border-t border-slate-100 pt-1.5 text-center text-[9px] text-slate-400">
                  {t("点外部空白处即关闭", "Click outside to dismiss")}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
