import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, X } from "lucide-react";
import { useI18n } from "../../i18n";

/** Alert Banner —— 常驻横幅：不自动消失，直到用户手动关闭 */
export default function AlertBannerDemo() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(true);
  return (
    <div className="absolute inset-0 flex flex-col bg-white px-3 pb-3 pt-12">
      <div className="min-h-0 flex-1 rounded-xl border border-slate-200 p-3">
        <div className="h-2 w-24 rounded bg-slate-200" />
        <div className="mt-2.5 h-2 w-full rounded bg-slate-100" />
        <div className="mt-1.5 h-2 w-2/3 rounded bg-slate-100" />
        <div className="mt-3 flex gap-2">
          <div className="h-10 flex-1 rounded-lg bg-slate-50 ring-1 ring-slate-100" />
          <div className="h-10 flex-1 rounded-lg bg-slate-50 ring-1 ring-slate-100" />
        </div>
      </div>
      <AnimatePresence>
        {visible && (
          <motion.div
            key="demo-banner"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-3 top-12 flex items-center gap-2 rounded-xl border border-amber-300/60 bg-amber-50 px-3 py-2"
          >
            <AlertTriangle size={14} className="shrink-0 text-amber-500" />
            <span className="text-[11px] font-medium text-amber-800">{t("存储空间已达 90%，请尽快清理。", "Storage is at 90% — clean up soon.")}</span>
            <button
              onClick={() => setVisible(false)}
              aria-label="关闭横幅"
              className="ml-auto shrink-0 text-amber-400 hover:text-amber-600"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {!visible && (
        <button
          onClick={() => setVisible(true)}
          className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-slate-900 px-3.5 py-1.5 text-[10px] font-medium text-white"
        >
          {t("重新显示横幅", "Show banner again")}
        </button>
      )}
    </div>
  );
}
