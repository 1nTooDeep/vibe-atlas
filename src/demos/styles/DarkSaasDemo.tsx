import { ArrowRight } from "lucide-react";
import { useI18n } from "../../i18n";

/** Dark SaaS —— 深灰底 + 细白边 + 聚光灯微光 + 单色强调 */
export default function DarkSaasDemo() {
  const { t } = useI18n();
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0b0f19]">
      {/* 聚光灯：顶部中央微光 */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{ background: "radial-gradient(ellipse 50% 60% at 50% 0%, rgb(129 140 248 / .18), transparent 70%)" }}
      />
      <div className="absolute left-1/2 top-1/2 w-64 -translate-x-1/2 -translate-y-1/2">
        <div className="rounded-2xl border border-white/[.08] bg-white/[.03] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500">API Status</span>
            <span className="rounded-full border border-white/10 bg-white/[.04] px-2 py-0.5 text-[9px] font-medium text-indigo-300">
              v2.4.1
            </span>
          </div>
          <div className="mt-3 text-lg font-semibold text-slate-200">99.98% <span className="text-xs font-normal text-slate-500">uptime</span></div>
          <div className="mt-1 text-[10px] text-slate-500">{t("本月全部区域正常", "All regions healthy this month")}</div>
          <div className="mt-3.5 flex gap-2">
            <button className="flex items-center gap-1 rounded-lg bg-indigo-500 px-3 py-1.5 text-[10px] font-semibold text-white transition hover:bg-indigo-400">
              {t("查看监控", "Open dashboard")} <ArrowRight size={11} />
            </button>
            <button className="rounded-lg border border-white/10 px-3 py-1.5 text-[10px] font-medium text-slate-400 transition hover:bg-white/[.04]">
              {t("日志", "Logs")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
