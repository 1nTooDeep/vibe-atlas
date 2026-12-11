import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useI18n } from "../../i18n";

/** Modal —— 画布内真实弹出的迷你模态框（遮罩阻断 + 居中面板） */
export default function ModalDemo() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <div className="absolute inset-0 bg-slate-100">
      <div className="grid h-full place-items-center">
        <button
          onClick={() => setOpen(true)}
          className="rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-slate-700"
        >
          {t("打开 Modal", "Open modal")}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            key="demo-modal-mask"
            className="absolute inset-0 z-20 grid place-items-center bg-slate-950/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              className="w-52 rounded-2xl bg-white p-4 shadow-2xl"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            >
              <div className="text-sm font-bold text-slate-900">{t("确认发布？", "Publish this?")}</div>
              <div className="mt-1 text-xs leading-relaxed text-slate-500">{t("发布后将推送给所有订阅者，此操作会打断浏览。", "Subscribers will be notified — this interrupts their browsing.")}</div>
              <div className="mt-3 flex justify-end gap-2">
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  {t("取消", "Cancel")}
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
                >
                  {t("确认发布", "Publish")}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
