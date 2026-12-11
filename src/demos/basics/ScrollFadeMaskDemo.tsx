import { useState, type CSSProperties } from "react";
import { useI18n } from "../../i18n";

const TABS = [
  "全部",
  "进行中",
  "已部署",
  "已回滚",
  "已取消",
  "归档",
  "待审核",
  "草稿箱",
] as const;

/** Scroll Fade Mask —— 横向滚动溢出的边缘渐隐（本站导航栏同款效果） */
export default function ScrollFadeMaskDemo() {
  const { t } = useI18n();
  const [fade, setFade] = useState(true);

  const mask: CSSProperties = fade
    ? {
        maskImage: "linear-gradient(to right, black calc(100% - 48px), transparent)",
        WebkitMaskImage: "linear-gradient(to right, black calc(100% - 48px), transparent)",
      }
    : {};

  return (
    <div className="absolute inset-0 flex flex-col bg-white pb-11 pt-12">
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3" style={mask}>
        {TABS.map((tab, i) => (
          <span
            key={tab}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-medium ${
              i === 1
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-600"
            }`}
          >
            {t(tab, ["All", "Running", "Deployed", "Rolled back", "Cancelled", "Archived", "In review", "Drafts"][i])}
          </span>
        ))}
      </div>
      <div className="px-4 text-[10px] leading-relaxed text-slate-400">
        {t("← 横向拖动试试：右缘渐隐提示『还有更多』", "← Drag sideways: the faded edge hints 'more content'")}
      </div>
      <button
        onClick={() => setFade((f) => !f)}
        className={`mx-auto mt-auto rounded-full px-4 py-1.5 text-[11px] font-medium transition-colors ${
          fade ? "bg-slate-900 text-white" : "border border-slate-300 bg-white text-slate-600"
        }`}
      >
        {t("右缘渐隐", "Fade mask")}
        {fade ? " ON" : " OFF"}
      </button>
    </div>
  );
}
