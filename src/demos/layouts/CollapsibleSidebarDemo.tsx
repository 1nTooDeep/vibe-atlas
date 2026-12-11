import { useState } from "react";
import { Folder, LayoutDashboard, PanelLeftClose, PanelLeftOpen, Settings, Users } from "lucide-react";
import { useI18n } from "../../i18n";



/** Collapsible Sidebar —— 可折叠侧边栏（点击收起/展开，宽度平滑过渡） */
export default function CollapsibleSidebarDemo() {
  const { t } = useI18n();
  const [open, setOpen] = useState(true);
  const items = [
    { icon: LayoutDashboard, label: t("仪表盘", "Dashboard") },
    { icon: Folder, label: t("项目", "Projects") },
    { icon: Users, label: t("成员", "Members") },
    { icon: Settings, label: t("设置", "Settings") },
  ];
  return (
    <div className="absolute inset-0 bg-slate-100 px-3.5 pb-3.5 pt-12">
      <div className="mx-auto flex h-full w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <aside
          className={`flex flex-col gap-1 border-r border-slate-100 bg-slate-50 p-2 transition-all duration-300 ${open ? "w-24" : "w-10"}`}
        >
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "收起侧边栏" : "展开侧边栏"}
            className="mb-1 grid h-6 w-6 place-items-center rounded-md bg-white text-slate-500 shadow-sm ring-1 ring-slate-200/80 transition hover:text-slate-800"
          >
            {open ? <PanelLeftClose size={13} /> : <PanelLeftOpen size={13} />}
          </button>
          {items.map((it) => (
            <div key={it.label} className="flex items-center gap-1.5 rounded-lg px-1.5 py-1.5 hover:bg-white" title={it.label}>
              <it.icon size={13} className="shrink-0 text-slate-500" />
              {open && <span className="truncate text-[10px] font-medium text-slate-600">{it.label}</span>}
            </div>
          ))}
        </aside>
        <div className="flex-1 p-3">
          <div className="h-2 w-1/3 rounded bg-slate-200" />
          <div className="mt-2 h-2 w-2/3 rounded bg-slate-100" />
          <div className="mt-1.5 h-2 w-1/2 rounded bg-slate-100" />
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="h-14 rounded-lg bg-slate-50 ring-1 ring-slate-100" />
            <div className="h-14 rounded-lg bg-slate-50 ring-1 ring-slate-100" />
          </div>
        </div>
      </div>
    </div>
  );
}
