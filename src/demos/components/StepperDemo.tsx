import { useState } from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { useI18n } from "../../i18n";

/** Stepper —— 三步流程：圆点 + 连接线，已完成步可点回 */
export default function StepperDemo() {
  const { t } = useI18n();
  const steps = [
    t("填资料", "Fill in info"),
    t("校验", "Validate"),
    t("完成", "Done"),
  ];
  const contents = [
    t("填写基础信息：名称、负责人、环境。", "Fill in basics: name, owner, environment."),
    t("校验配置：连接测试、权限检查。", "Validate config: connectivity, permissions."),
    t("全部就绪，可以发布了 🎉", "All set — ready to publish 🎉"),
  ];
  const [cur, setCur] = useState(0);

  return (
    <div className="absolute inset-0 flex flex-col bg-white px-4 pb-11 pt-12">
      {/* 步骤头 */}
      <div className="flex items-center">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center">
            <button
              onClick={() => i < cur && setCur(i)}
              disabled={i >= cur}
              aria-current={i === cur ? "step" : undefined}
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-bold transition-colors ${
                i < cur
                  ? "bg-emerald-500 text-white hover:bg-emerald-600"
                  : i === cur
                    ? "bg-slate-900 text-white ring-4 ring-slate-900/10"
                    : "bg-slate-100 text-slate-400"
              }`}
            >
              {i < cur ? <Check size={12} /> : i + 1}
            </button>
            <span
              className={`ml-1.5 shrink-0 whitespace-nowrap text-[10px] font-medium ${
                i === cur ? "text-slate-900" : i < cur ? "text-slate-500" : "text-slate-400"
              }`}
            >
              {s}
            </span>
            {i < steps.length - 1 && (
              <span className="relative mx-1.5 h-0.5 min-w-2 flex-1 rounded-full bg-slate-200">
                <motion.span
                  className="absolute inset-y-0 left-0 rounded-full bg-emerald-500"
                  initial={false}
                  animate={{ width: i < cur ? "100%" : "0%" }}
                  transition={{ duration: 0.25 }}
                />
              </span>
            )}
          </div>
        ))}
      </div>
      {/* 步骤内容 */}
      <motion.div
        key={cur}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.15 }}
        className="mt-3 flex-1 rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-[11px] leading-relaxed text-slate-600"
      >
        {contents[cur]}
      </motion.div>
      {/* 底部导航 */}
      <div className="mt-2.5 flex justify-end gap-1.5">
        <button
          onClick={() => setCur((c) => Math.max(0, c - 1))}
          disabled={cur === 0}
          className="rounded-lg border border-slate-200 px-3 py-1 text-[10px] font-medium text-slate-600 transition disabled:cursor-not-allowed disabled:opacity-40"
        >
          {t("上一步", "Back")}
        </button>
        <button
          onClick={() => setCur((c) => Math.min(steps.length - 1, c + 1))}
          disabled={cur === steps.length - 1}
          className="rounded-lg bg-slate-900 px-3 py-1 text-[10px] font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {t("下一步", "Next")}
        </button>
      </div>
    </div>
  );
}
