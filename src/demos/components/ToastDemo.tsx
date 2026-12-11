import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";
import { useI18n } from "../../i18n";

interface ToastItem {
  id: number;
  kind: "success" | "error";
}

/** Toast —— 画布内真实触发的轻提示（堆叠上限 3 条，自动消失） */
export default function ToastDemo() {
  const { t } = useI18n();
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const push = (kind: ToastItem["kind"]) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-2), { id, kind }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2200);
  };

  return (
    <div className="absolute inset-0 bg-slate-100">
      <div className="flex h-full flex-col items-center justify-center gap-2">
        <button
          onClick={() => push("success")}
          className="rounded-full bg-emerald-600 px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-emerald-500"
        >
          {t("触发成功 Toast", "Fire success toast")}
        </button>
        <button
          onClick={() => push("error")}
          className="rounded-full bg-rose-600 px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-rose-500"
        >
          {t("触发失败 Toast", "Fire error toast")}
        </button>
      </div>
      <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5">
        <AnimatePresence>
          {toasts.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ type: "spring", stiffness: 400, damping: 26 }}
              className="flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-white shadow-lg"
              style={{ backgroundColor: item.kind === "success" ? "#059669" : "#dc2626" }}
            >
              {item.kind === "success" ? <Check size={12} /> : <X size={12} />}
              {item.kind === "success"
                ? t("已保存到草稿箱", "Saved to drafts")
                : t("网络错误，请重试", "Network error — retry")}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
