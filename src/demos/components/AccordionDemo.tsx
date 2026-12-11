import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useI18n } from "../../i18n";

/** Accordion —— FAQ 手风琴：grid-template-rows 平滑高度过渡 + chevron 旋转 */
export default function AccordionDemo() {
  const { t } = useI18n();
  const faqs = [
    { q: t("支持哪些部署方式？", "Which deployment options are supported?"), a: t("静态托管、Docker、Serverless 均可，一行命令切换。", "Static hosting, Docker, Serverless — one command to switch.") },
    { q: t("数据会离开本地吗？", "Does data ever leave my device?"), a: t("不会，全部索引与检索都在浏览器本地完成，零网络请求。", "Never. All indexing and search run locally in your browser — zero network requests.") },
    { q: t("如何自定义主题？", "How do I customize the theme?"), a: t("修改 CSS token（颜色/圆角/字体）即可全局生效。", "Edit the CSS tokens (colors/radius/fonts) and it applies site-wide.") },
  ];
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div className="absolute inset-0 bg-white p-3">
      <div className="flex h-full flex-col justify-center gap-1.5">
        {faqs.map((f, i) => {
          const open = openIdx === i;
          return (
            <div key={f.q} className="rounded-lg border border-slate-200">
              <button
                onClick={() => setOpenIdx(open ? null : i)}
                aria-expanded={open}
                className={`flex w-full items-center justify-between px-2.5 py-2 text-left text-[11px] font-medium transition-colors ${
                  open ? "text-slate-900" : "text-slate-600 hover:text-slate-800"
                }`}
              >
                {f.q}
                <ChevronDown
                  size={13}
                  className={`shrink-0 text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <p className="px-2.5 pb-2 text-[10px] leading-relaxed text-slate-500">{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
