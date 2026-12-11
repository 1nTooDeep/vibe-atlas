import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, Trash2 } from "lucide-react";
import { useI18n } from "../../i18n";

/** Sticky Action Bar —— 吸底操作栏：勾选行后切换为批量操作条 */
export default function StickyActionBarDemo() {
  const { t } = useI18n();
  const rows = Array.from({ length: 9 }, (_, i) => ({
    id: i,
    label: `${t("记录", "Record")} #${3001 + i}`,
  }));
  const [picked, setPicked] = useState<number[]>([]);

  const toggle = (id: number) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <div className="absolute inset-0 bg-slate-100 p-3.5">
      <div className="relative mx-auto flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-2 pt-2.5">
          {rows.map((r) => (
            <label
              key={r.id}
              className="mb-1 flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-slate-50"
            >
              <input
                type="checkbox"
                checked={picked.includes(r.id)}
                onChange={() => toggle(r.id)}
                className="h-3 w-3 accent-slate-900"
              />
              <span className="text-[10px] font-medium text-slate-600">{r.label}</span>
              <span className="ml-auto h-1 w-10 rounded bg-slate-100" />
            </label>
          ))}
        </div>
        {/* 吸底操作栏：批量条 ↔ 表单条 */}
        <AnimatePresence>
          {picked.length > 0 ? (
            <motion.div
              key="batch"
              initial={{ y: 44 }}
              animate={{ y: 0 }}
              exit={{ y: 44 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="z-10 flex items-center gap-2 border-t border-slate-200 bg-slate-900 px-3 py-2"
            >
              <span className="text-[10px] font-semibold tabular-nums text-sky-400">
                {t(`已选 ${picked.length} 项`, `${picked.length} selected`)}
              </span>
              <button className="ml-auto flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-[10px] font-medium text-white">
                <Download size={11} /> {t("导出", "Export")}
              </button>
              <button className="flex items-center gap-1 rounded-md bg-rose-600 px-2 py-1 text-[10px] font-medium text-white">
                <Trash2 size={11} /> {t("删除", "Delete")}
              </button>
              <button
                onClick={() => setPicked([])}
                className="text-[10px] text-white/60 hover:text-white"
              >
                {t("清空", "Clear")}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ y: 44 }}
              animate={{ y: 0 }}
              exit={{ y: 44 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="z-10 flex items-center border-t border-slate-200 bg-white px-3 py-2"
            >
              <button className="text-[10px] font-medium text-slate-500">{t("取消", "Cancel")}</button>
              <button className="ml-3 text-[10px] font-medium text-slate-600">{t("保存草稿", "Save draft")}</button>
              <button className="ml-auto rounded-md bg-slate-900 px-3 py-1 text-[10px] font-semibold text-white">
                {t("提交", "Submit")}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
