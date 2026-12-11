import { useState } from "react";
import { motion } from "motion/react";
import { useI18n } from "../../i18n";

/** Tabs —— 选项卡：选中指示线 layoutId 滑动跟随（内容避开标注区） */
export default function TabsDemo() {
  const { t } = useI18n();
  const TABS = [t("概览", "Overview"), t("日志", "Logs"), t("配置", "Config")];
  const CONTENT = [
    t("服务运行 42 天 · QPS 1.2k · 错误率 0.01%", "Uptime 42 days · QPS 1.2k · 0.01% error rate"),
    t("10:24:01 INFO  健康检查通过\n10:24:31 INFO  缓存命中率 98.2%", "10:24:01 INFO  health check passed\n10:24:31 INFO  cache hit rate 98.2%"),
    t("副本数 3 · 超时 30s · 重试 2 次", "Replicas 3 · timeout 30s · retries 2"),
  ];
  const [tab, setTab] = useState(0);

  return (
    <div className="absolute inset-0 flex flex-col bg-white px-4 pb-11 pt-12">
      <div className="flex gap-4 border-b border-slate-200">
        {TABS.map((label, i) => (
          <button
            key={label}
            role="tab"
            aria-selected={i === tab}
            onClick={() => setTab(i)}
            className={`relative pb-1.5 text-xs transition-colors ${
              i === tab ? "font-semibold text-slate-900" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            {label}
            {i === tab && (
              <motion.span
                layoutId="demo-tabs-underline"
                className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-slate-900"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}
          </button>
        ))}
      </div>
      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.15 }}
        className="mt-3 flex-1 rounded-lg bg-slate-50 p-3 text-[10px] leading-relaxed whitespace-pre-line text-slate-500 ring-1 ring-slate-100"
      >
        {CONTENT[tab]}
      </motion.div>
    </div>
  );
}
