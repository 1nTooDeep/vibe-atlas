import { Trash2 } from "lucide-react";
import { useI18n } from "../../i18n";

const ROWS = [
  { name: "/api/v2/deploy", qps: "1,284", status: "running" },
  { name: "/api/v2/logs/query", qps: "862", status: "running" },
  { name: "/api/v1/legacy-auth", qps: "97", status: "deprecated" },
  { name: "/api/v2/cache/flush", qps: "45", status: "rolledback" },
  { name: "/internal/cron/cleanup", qps: "12", status: "failed" },
  { name: "/api/v2/webhooks", qps: "231", status: "running" },
  { name: "/api/v2/billing/export", qps: "8", status: "running" },
  { name: "/internal/debug/pprof", qps: "3", status: "failed" },
];

/** Data Table —— 吸顶表头 / tabular-nums / 行悬停显操作 / 单行省略 / 固定操作列 */
export default function DataTableDemo() {
  const { t } = useI18n();
  const statusBadge = (s: string) => {
    if (s === "running") return { text: t("运行中", "running"), cls: "bg-emerald-500/10 text-emerald-700" };
    if (s === "rolledback") return { text: t("已回滚", "rolled back"), cls: "bg-amber-500/10 text-amber-700" };
    if (s === "failed") return { text: t("已失败", "failed"), cls: "bg-rose-500/10 text-rose-700" };
    return { text: t("已弃用", "deprecated"), cls: "bg-slate-500/10 text-slate-500" };
  };

  return (
    <div className="absolute inset-0 bg-slate-50 p-3.5">
      <div className="h-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="h-full overflow-y-auto">
          {/* 吸顶表头 */}
          <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[9px] font-semibold text-slate-500 shadow-[0_1px_0_rgb(2_6_23/0.06)]">
            <span className="w-28 shrink-0">{t("端点", "Endpoint")}</span>
            <span className="flex-1 text-right">{t("QPS", "QPS")}</span>
            <span className="w-12 shrink-0">{t("状态", "Status")}</span>
            <span className="w-12 shrink-0 text-right">{t("操作", "Actions")}</span>
          </div>
          {ROWS.map((r) => {
            const badge = statusBadge(r.status);
            return (
              <div key={r.name} className="group flex items-center gap-2 border-b border-slate-100 px-2.5 py-1.5 hover:bg-slate-50">
                <span className="w-28 shrink-0 truncate font-mono text-[10px] text-slate-700" title={r.name}>
                  {r.name}
                </span>
                <span className="flex-1 text-right text-[10px] font-semibold tabular-nums text-slate-800">{r.qps}</span>
                <span className="w-12 shrink-0">
                  <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-semibold ${badge.cls}`}>{badge.text}</span>
                </span>
                <span className="flex w-12 shrink-0 items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  <button aria-label={t("编辑", "Edit")} className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                    ✎
                  </button>
                  <button aria-label={t("删除", "Delete")} className="rounded p-0.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600">
                    <Trash2 size={11} />
                  </button>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
