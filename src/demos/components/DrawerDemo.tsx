import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useI18n } from "../../i18n";

/** Drawer —— 画布内从右侧滑出的迷你抽屉（弹簧过渡 + 遮罩） */
export default function DrawerDemo() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <div className="absolute inset-0 overflow-hidden bg-slate-100">
      <div className="grid h-full place-items-center">
        <button
          onClick={() => setOpen(true)}
          className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:border-slate-400"
        >
          {t("打开 Drawer →", "Open drawer →")}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="demo-drawer-mask"
              className="absolute inset-0 z-20 bg-slate-950/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              key="demo-drawer-panel"
              className="absolute inset-y-0 right-0 z-30 flex w-44 flex-col gap-2 bg-white p-3 shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">{t("详情面板", "Details panel")}</span>
                <button onClick={() => setOpen(false)} aria-label="关闭抽屉" className="text-slate-400 hover:text-slate-700">
                  <X size={14} />
                </button>
              </div>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="rounded-lg bg-slate-50 px-2.5 py-2">
                  <div className="h-1.5 w-3/4 rounded bg-slate-200" />
                  <div className="mt-1 h-1.5 w-1/2 rounded bg-slate-200/80" />
                </div>
              ))}
              <div className="mt-auto rounded-lg bg-slate-900 py-1.5 text-center text-[10px] font-semibold text-white">
                {t("主页面还在，只是被推到一边", "Main page still there — just nudged aside")}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
