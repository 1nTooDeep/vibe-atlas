import { useState } from "react";
import { Bell, Heart, MoreHorizontal, Search, Share2, X } from "lucide-react";
import { useI18n } from "../../i18n";

/** Touch Target —— 热区透视：视觉 16px 的图标，热区必须 44px */
export default function TouchTargetDemo() {
  const { t } = useI18n();
  const [xray, setXray] = useState(false);
  const [hits, setHits] = useState(0);

  const icons = [Search, Bell, Heart, Share2, MoreHorizontal];

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3.5 bg-white p-4 pb-10 pt-11">
      <button
        role="switch"
        aria-checked={xray}
        onClick={() => setXray((x) => !x)}
        className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-medium transition ${
          xray ? "border-sky-500 bg-sky-50 text-sky-700" : "border-slate-200 text-slate-500 hover:border-slate-300"
        }`}
      >
        <span className={`relative h-3.5 w-6 rounded-full transition-colors ${xray ? "bg-sky-500" : "bg-slate-300"}`}>
          <span className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-white shadow transition-all ${xray ? "left-3" : "left-0.5"}`} />
        </span>
        {t("热区透视", "Hit-area x-ray")}
      </button>

      {/* 达标行：视觉 16px，热区 44px（h-11 w-11） */}
      <div className="flex items-center">
        {icons.map((Icon, i) => (
          <button
            key={i}
            onClick={() => setHits((h) => h + 1)}
            aria-label={t("图标按钮", "Icon button")}
            className={`relative grid h-11 w-11 place-items-center rounded-lg text-slate-500 transition hover:text-slate-800 ${
              xray ? "border border-dashed border-sky-400 bg-sky-50/50" : ""
            }`}
          >
            <Icon size={16} />
            {xray && <span className="absolute -bottom-0.5 right-0.5 font-mono text-[7px] text-sky-500">44</span>}
          </button>
        ))}
      </div>

      {/* 违规行：紧贴的 16px 裸图标 */}
      <div className="flex items-center gap-0.5">
        {[X, Heart, Bell].map((Icon, i) => (
          <button
            key={i}
            onClick={() => setHits((h) => h + 1)}
            aria-label={t("过小的按钮", "Undersized button")}
            className={`grid h-4 w-4 place-items-center text-slate-400 ${
              xray ? "border border-dashed border-rose-400 bg-rose-50" : ""
            }`}
          >
            <Icon size={11} />
          </button>
        ))}
        <span className={`ml-2 text-[8.5px] ${xray ? "text-rose-500" : "text-slate-300"}`}>
          {t("16px 裸图标：手指的噩梦", "16px bare icons: a finger's nightmare")}
        </span>
      </div>

      <p className="text-[9px] tabular-nums text-slate-400">
        {t("点中次数", "Taps landed")}: <span className="font-semibold text-slate-600">{hits}</span>
        {" · "}{t("上排随便点，下排试试瞄", "Top row: easy. Bottom row: aim carefully.")}
      </p>
    </div>
  );
}
