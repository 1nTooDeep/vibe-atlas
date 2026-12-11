import { useState } from "react";
import { useI18n } from "../../i18n";

const LOREM =
  "这是一段后端接口返回的、长度完全不可控的长文案：它可能只有一行，也可能塞满了产品负责人临时加的需求描述、公告、免责声明，以及一段谁也不会读完的版本说明。";

/** Line Clamp / Truncate —— 完整 / 单行 truncate / 两行 line-clamp-2 切换 */
export default function LineClampDemo() {
  const { t } = useI18n();
  const [mode, setMode] = useState<"full" | "one" | "two">("two");

  const titleCls = mode === "full" ? "" : "truncate";
  const bodyCls =
    mode === "full" ? "" : mode === "one" ? "truncate" : "line-clamp-2";

  return (
    <div className="absolute inset-0 flex flex-col bg-white px-4 pb-11 pt-12">
      <div className="rounded-2xl border border-slate-200/80 p-3.5">
        <div className="flex items-center gap-2">
          <span className="h-8 w-8 shrink-0 rounded-full bg-slate-100" />
          <div className="min-w-0 flex-1">
            <p
              title={t("运营活动配置中心的弹窗组件重构方案（含兼容旧版弹窗栈的迁移说明）", "The dialog-stack refactor plan (with legacy migration notes)")}
              className={`text-xs font-bold text-slate-900 ${titleCls}`}
            >
              {t(
                "运营活动配置中心的弹窗组件重构方案（含兼容旧版弹窗栈的迁移说明）",
                "The dialog-stack refactor plan (with legacy migration notes)",
              )}
            </p>
            <p className={`mt-0.5 text-[10px] text-slate-400 ${bodyCls}`}>{LOREM}</p>
          </div>
        </div>
      </div>
      <div className="mt-3 flex gap-1 self-start rounded-full bg-slate-100 p-1">
        {([
          ["full", "完整"],
          ["one", "truncate"],
          ["two", "clamp-2"],
        ] as const).map(([m, label]) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors ${
              mode === m ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="mt-auto text-center text-[10px] text-slate-400">
        {t("悬停标题可看全文 · flex 子项记得 min-w-0", "Hover the title for full text · remember min-w-0 in flex")}
      </p>
    </div>
  );
}
