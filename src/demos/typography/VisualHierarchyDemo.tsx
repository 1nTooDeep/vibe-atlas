import { useState } from "react";
import { useI18n } from "../../i18n";

/** Visual Hierarchy —— 字号/字重/灰度三杠杆（可一键拍平对比） */
export default function VisualHierarchyDemo() {
  const { t } = useI18n();
  const [flat, setFlat] = useState(false);
  return (
    <div className="absolute inset-0 bg-white px-4 pb-4 pt-12">
      <div className="rounded-2xl border border-slate-200/80 p-3.5">
        <div className={flat ? "text-xs font-normal text-slate-500" : "text-base font-bold text-slate-900"}>
          {t("部署失败：磁盘空间不足", "Deploy failed: disk full")}
        </div>
        <div className={`mt-1.5 leading-relaxed ${flat ? "text-xs font-normal text-slate-500" : "text-xs text-slate-600"}`}>
          {t("构建 #2041 在拉取镜像时因 /var/lib/docker 分区写满而中断，已自动回滚到上一个稳定版本。", "Build #2041 aborted while pulling the image — /var/lib/docker is full. Auto-rolled back to the last stable release.")}
        </div>
        <div className={flat ? "mt-1.5 text-xs font-normal text-slate-500" : "mt-1.5 text-[10px] font-medium text-slate-400"}>
          {t("3 分钟前 · 生产环境 · 触发人：ci-bot", "3 min ago · production · triggered by ci-bot")}
        </div>
        {flat && (
          <div className="mt-2 rounded-lg bg-slate-100 px-2.5 py-1.5 text-[10px] text-slate-500">
            {t("👆 扁平化后：所有信息一个 weight，眼睛不知道先看哪", "👆 Flattened: every line the same weight — eyes don’t know where to land")}
          </div>
        )}
      </div>
      <button
        onClick={() => setFlat((f) => !f)}
        className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-slate-900 px-3.5 py-1.5 text-[11px] font-medium text-white"
      >
        {flat ? t("恢复层级", "Restore hierarchy") : t("一键拍平对比", "Flatten to compare")}
      </button>
    </div>
  );
}
