import { useState } from "react";
import { motion } from "motion/react";
import { Bell } from "lucide-react";
import { useI18n } from "../../i18n";

/** Badge —— 角标三形态：计数胶囊（99+ 折叠）/ 软标签，数字变化带弹跳 */
export default function BadgeDemo() {
  const { t } = useI18n();
  const [count, setCount] = useState(3);
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white">
      <div className="relative">
        <div className="grid h-11 w-11 place-items-center rounded-2xl border border-slate-200 text-slate-500">
          <Bell size={18} />
        </div>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 15 }}
            className="absolute -right-1.5 -top-1.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white"
          >
            {count > 99 ? "99+" : count}
          </motion.span>
        )}
      </div>
      <div className="flex flex-wrap justify-center gap-1.5">
        <button
          onClick={() => setCount((c) => c + 7)}
          className="rounded-full border border-slate-200 px-3 py-1.5 text-[10px] font-medium text-slate-600 hover:border-slate-300"
        >
          {t("+7 条通知", "+7 notifications")}
        </button>
        <button
          onClick={() => setCount(128)}
          className="rounded-full border border-slate-200 px-3 py-1.5 text-[10px] font-medium text-slate-600 hover:border-slate-300"
        >
          {t("模拟 99+", "Simulate 99+")}
        </button>
        <button
          onClick={() => setCount(0)}
          className="rounded-full border border-slate-200 px-3 py-1.5 text-[10px] font-medium text-slate-600 hover:border-slate-300"
        >
          {t("清零", "Reset")}
        </button>
      </div>
      <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
        {t("● soft 徽章 · 运行中", "● soft badge · running")}
      </span>
    </div>
  );
}
