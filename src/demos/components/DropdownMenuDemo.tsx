import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Copy, MoreVertical, Pencil, Trash2 } from "lucide-react";
import { useI18n } from "../../i18n";

/** Dropdown Menu —— ⋮ 触发的命令菜单：只执行命令，不选表单值 */
export default function DropdownMenuDemo() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [ran, setRan] = useState<string | null>(null);

  const run = (cmd: string) => {
    setOpen(false);
    setRan(cmd);
    window.setTimeout(() => setRan(null), 1400);
  };

  return (
    <div className="absolute inset-0 bg-white">
      {open && <div className="absolute inset-0" onClick={() => setOpen(false)} />}
      <div className="relative flex h-full flex-col justify-center px-4">
        {/* 表格行示意 */}
        <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 px-3 py-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-[9px] font-bold text-slate-500">
            WZ
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-semibold text-slate-800">wangzhe@vibe.dev</div>
            <div className="text-[9px] text-slate-400">{t("管理员 · 上次活跃 2h 前", "Admin · active 2h ago")}</div>
          </div>
          <div className="relative">
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={t("更多操作", "More actions")}
              className="grid h-7 w-7 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <MoreVertical size={15} />
            </button>
            <AnimatePresence>
              {open && (
                <motion.div
                  key="dd-menu"
                  initial={{ opacity: 0, y: -4, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.97 }}
                  transition={{ duration: 0.13 }}
                  role="menu"
                  className="absolute right-0 top-full z-20 mt-1.5 w-36 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl"
                >
                  <button
                    role="menuitem"
                    onClick={() => run(t("编辑", "Edit"))}
                    className="flex w-full items-center gap-2 px-2.5 py-1.5 text-[11px] text-slate-700 hover:bg-slate-50"
                  >
                    <Pencil size={12} className="text-slate-400" /> {t("编辑", "Edit")}
                  </button>
                  <button
                    role="menuitem"
                    onClick={() => run(t("复制 ID", "Copy ID"))}
                    className="flex w-full items-center gap-2 px-2.5 py-1.5 text-[11px] text-slate-700 hover:bg-slate-50"
                  >
                    <Copy size={12} className="text-slate-400" /> {t("复制 ID", "Copy ID")}
                  </button>
                  <div className="my-1 border-t border-slate-100" />
                  <button
                    role="menuitem"
                    onClick={() => run(t("删除", "Delete"))}
                    className="flex w-full items-center gap-2 px-2.5 py-1.5 text-[11px] font-medium text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 size={12} /> {t("删除", "Delete")}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-3 text-center text-[10px] text-slate-400">
          {t("只触发命令，不选表单值 · 破坏项标红", "Commands only, never value picking · destructive in red")}
        </p>
      </div>
      <AnimatePresence>
        {ran && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-3 left-1/2 z-30 -translate-x-1/2 rounded-full bg-slate-900 px-3 py-1 text-[10px] font-medium text-white shadow-lg"
          >
            {t("已执行：", "Ran: ")} {ran}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
