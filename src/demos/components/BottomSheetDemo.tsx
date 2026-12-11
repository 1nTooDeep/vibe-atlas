import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Filter, Share2, Star } from "lucide-react";
import { useI18n } from "../../i18n";

/** Bottom Sheet —— 手机框内底部升起：把手 + 遮罩关闭 + 下拉关闭 */
export default function BottomSheetDemo() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  const actions = [
    { icon: Filter, zh: "筛选结果", en: "Filter results" },
    { icon: Share2, zh: "分享链接", en: "Share link" },
    { icon: Star, zh: "收藏", en: "Favorite" },
  ];

  return (
    <div className="absolute inset-0 grid place-items-center bg-slate-100 p-3 pb-10 pt-11">
      {/* 手机框 */}
      <div className="relative h-full max-h-44 w-28 overflow-hidden rounded-[18px] border-2 border-slate-800 bg-white shadow-md">
        <div className="flex h-full flex-col p-2">
          <div className="h-1.5 w-10 rounded-full bg-slate-200" />
          <div className="mt-2 space-y-1.5">
            <div className="h-8 rounded-lg bg-slate-100" />
            <div className="h-8 rounded-lg bg-slate-100" />
            <div className="h-8 rounded-lg bg-slate-100" />
          </div>
          <button
            onClick={() => setOpen(true)}
            className="mt-auto rounded-lg bg-slate-900 py-1.5 text-[9px] font-semibold text-white transition hover:bg-slate-700"
          >
            {t("更多操作", "More actions")}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <>
              <motion.div
                className="absolute inset-0 bg-slate-950/40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
              />
              <motion.div
                className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-white pb-2 shadow-[0_-8px_30px_rgb(15_23_42/0.18)]"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 30 }}
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 0.6 }}
                onDragEnd={(_, info) => { if (info.offset.y > 50 || info.velocity.y > 400) setOpen(false); }}
              >
                {/* 拖拽把手 */}
                <div className="grid cursor-grab place-items-center py-1.5 active:cursor-grabbing">
                  <div className="h-1 w-7 rounded-full bg-slate-300" />
                </div>
                {actions.map((a) => (
                  <button
                    key={a.en}
                    onClick={() => setOpen(false)}
                    className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-[9px] font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    <a.icon size={11} className="text-slate-400" />
                    {t(a.zh, a.en)}
                  </button>
                ))}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
