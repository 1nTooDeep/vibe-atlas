import { useRef, useState } from "react";
import { motion } from "motion/react";
import { useI18n } from "../../i18n";

/** Optimistic UI —— 点击立即变更，失败自动回滚 */
export default function OptimisticUIDemo() {
  const { t } = useI18n();
  const [count, setCount] = useState(128);
  const [liked, setLiked] = useState(false);
  const [status, setStatus] = useState<"idle" | "pending" | "ok" | "rollback">("idle");
  const busy = useRef(false);

  const submit = (willFail: boolean) => {
    if (busy.current) return;
    busy.current = true;
    setCount((c) => c + 1); // 1. 立即变更（不等接口）
    setLiked(true);
    setStatus("pending");
    window.setTimeout(() => {
      if (willFail) {
        setCount((c) => c - 1); // 3. 失败回滚
        setLiked(false);
        setStatus("rollback");
      } else {
        setStatus("ok");
      }
      busy.current = false;
    }, 900);
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white">
      <div className="flex items-center gap-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => submit(false)}
          aria-label={t("点赞（模拟成功）", "Like (simulated success)")}
          className={`grid h-12 w-12 place-items-center rounded-full border transition-colors ${
            liked ? "border-rose-300 bg-rose-500/10" : "border-slate-200"
          }`}
        >
          <motion.span
            key={count}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 16 }}
            className={`text-lg ${liked ? "text-rose-500" : "text-slate-400"}`}
          >
            ♥
          </motion.span>
        </motion.button>
        <span className="text-xl font-black tabular-nums text-slate-900">{count}</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => submit(false)}
          className="rounded-full border border-slate-200 px-3 py-1 text-[10px] font-medium text-slate-600 hover:border-slate-300"
        >
          {t("模拟成功请求", "Simulate success")}
        </button>
        <button
          onClick={() => submit(true)}
          className="rounded-full border border-slate-200 px-3 py-1 text-[10px] font-medium text-slate-600 hover:border-slate-300"
        >
          {t("模拟失败请求", "Simulate failure")}
        </button>
      </div>
      <motion.p
        key={status}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className={`text-[10px] font-medium ${
          status === "rollback"
            ? "text-rose-600"
            : status === "ok"
              ? "text-emerald-600"
              : status === "pending"
                ? "text-slate-400"
                : "text-slate-300"
        }`}
      >
        {status === "idle" && t("UI 先变，接口后到", "UI first, API later")}
        {status === "pending" && t("已乐观变更，请求中…", "Optimistic change applied, awaiting API…")}
        {status === "ok" && t("接口确认，保持成功态", "API confirmed — state kept")}
        {status === "rollback" && t("接口失败 → 静默回滚 + 弹 Toast", "API failed → rolled back with a toast")}
      </motion.p>
    </div>
  );
}
