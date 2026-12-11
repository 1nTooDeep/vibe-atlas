import { Bell, Folder, LayoutDashboard, Search, Settings } from "lucide-react";
import { useI18n } from "../../i18n";

/** App Shell —— 固定顶栏 + 侧栏，唯一滚动源在主内容区 */
export default function AppShellDemo() {
  const { t } = useI18n();
  const icons = [LayoutDashboard, Folder, Settings];

  return (
    <div className="absolute inset-0 bg-slate-100 p-3.5">
      <div className="mx-auto flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {/* 顶栏：不随内容滚动 */}
        <div className="flex shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-3 py-2 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="ml-2 text-[9px] font-semibold text-slate-500">{t("固定顶栏", "Fixed top bar")}</span>
          <Search size={11} className="ml-auto text-slate-300" />
          <Bell size={11} className="text-slate-300" />
        </div>
        <div className="flex min-h-0 flex-1">
          {/* 侧栏：独立于主内容 */}
          <aside className="flex w-10 shrink-0 flex-col items-center gap-2 border-r border-slate-100 bg-slate-50 py-2.5">
            {icons.map((Icon, i) => (
              <Icon key={i} size={13} className={i === 0 ? "text-slate-700" : "text-slate-300"} />
            ))}
            <span className="mt-auto text-[8px] font-medium text-slate-300">{t("侧栏", "Side")}</span>
          </aside>
          {/* 主内容区：唯一滚动源 */}
          <main className="min-w-0 flex-1 overflow-y-auto bg-slate-50/60">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="flex items-center gap-2 border-b border-slate-100 bg-white px-3 py-2">
                <div className="h-4 w-4 rounded bg-slate-100" />
                <div className="flex-1">
                  <div className="h-1.5 w-2/3 rounded bg-slate-200" />
                  <div className="mt-1 h-1.5 w-1/3 rounded bg-slate-100" />
                </div>
                <span className="text-[8px] tabular-nums text-slate-300">#{2041 + i}</span>
              </div>
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}
