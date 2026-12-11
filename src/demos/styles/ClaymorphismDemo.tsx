import { Download, Rocket, ThumbsUp } from "lucide-react";
import { useI18n } from "../../i18n";

/** Claymorphism —— 胖圆角 + 内高光 + 彩色软投影，hover 上浮 active 压扁 */
export default function ClaymorphismDemo() {
  const { t } = useI18n();
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-gradient-to-br from-indigo-50 via-violet-50 to-sky-50">
      <div className="fx-clay flex items-center gap-2.5 bg-indigo-500 px-7 py-4 text-white transition-transform duration-200 hover:-translate-y-1 active:translate-y-0 active:scale-[0.97]">
        <Rocket />
        <span className="text-sm font-bold">{t("发布新版本", "Ship a release")}</span>
      </div>
      <div className="flex gap-4">
        <button className="fx-clay flex items-center gap-1.5 bg-amber-400 px-5 py-3 text-xs font-bold text-amber-900 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95">
          <ThumbsUp size={14} /> {t("点赞", "Like")}
        </button>
        <button className="fx-clay flex items-center gap-1.5 bg-emerald-400 px-5 py-3 text-xs font-bold text-emerald-900 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95">
          <Download size={14} /> {t("下载", "Download")}
        </button>
      </div>
    </div>
  );
}
