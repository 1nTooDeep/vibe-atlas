import { Fragment, useState } from "react";
import { ChevronRight } from "lucide-react";
import { useI18n } from "../../i18n";



/** Breadcrumb —— 点击任意层级回退，当前级高亮不可点 */
export default function BreadcrumbDemo() {
  const { t } = useI18n();
  const crumbs = [t("首页", "Home"), t("产品", "Products"), t("硬件", "Hardware"), t("传感器", "Sensors"), t("详情", "Details")];
  const [level, setLevel] = useState(4);
  return (
    <div className="absolute inset-0 bg-white">
      <div className="grid h-full place-items-center">
        <div className="w-full max-w-64 rounded-2xl border border-slate-200 p-3.5">
          <nav aria-label="面包屑" className="flex flex-wrap items-center gap-1 text-xs">
            {crumbs.map((c, i) => (
              <Fragment key={c}>
                {i > 0 && <ChevronRight size={12} className="shrink-0 text-slate-300" />}
                <button
                  onClick={() => setLevel(i)}
                  disabled={i === level}
                  className={`whitespace-nowrap transition-colors ${
                    i === level ? "font-semibold text-slate-900" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {c}
                </button>
              </Fragment>
            ))}
          </nav>
          <div className="mt-2.5 rounded-lg bg-slate-50 px-2.5 py-2 text-[10px] text-slate-400">
            {t(`当前位于：${crumbs[level]}（第 ${level + 1} 级）—— 点左侧层级名可回退`, `Now at: ${crumbs[level]} (level ${level + 1}) — click a parent to go back`)}
          </div>
        </div>
      </div>
    </div>
  );
}
