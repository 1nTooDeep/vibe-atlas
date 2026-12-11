import { useState } from "react";
import { useI18n } from "../../i18n";

/** Slider —— 单值 / 双值区间：原生 range 打底，键盘方向键天然可用 */
export default function SliderDemo() {
  const { t } = useI18n();
  const [dual, setDual] = useState(false);
  const [v, setV] = useState(64);
  const [lo, setLo] = useState(24);
  const [hi, setHi] = useState(72);

  const fill = dual
    ? { left: `${lo}%`, width: `${hi - lo}%` }
    : { left: 0, width: `${v}%` };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white p-4 pb-10 pt-11">
      <div className="flex rounded-full bg-slate-100 p-0.5 text-[10px] font-medium">
        <button onClick={() => setDual(false)} className={`rounded-full px-3 py-1 transition ${!dual ? "bg-white text-slate-900 shadow-sm" : "text-slate-400"}`}>
          {t("单值 · 音量", "Single · volume")}
        </button>
        <button onClick={() => setDual(true)} className={`rounded-full px-3 py-1 transition ${dual ? "bg-white text-slate-900 shadow-sm" : "text-slate-400"}`}>
          {t("双值 · 价格", "Dual · price")}
        </button>
      </div>

      <div className="w-full max-w-[250px]">
        <div className="mb-1.5 flex justify-between font-mono text-[10px] tabular-nums text-slate-500">
          {dual ? (
            <>
              <span>${lo}</span>
              <span className="text-slate-300">{t("区间", "range")}</span>
              <span>${hi}</span>
            </>
          ) : (
            <>
              <span>{t("音量", "Volume")}</span>
              <span className="font-bold text-slate-800">{v}%</span>
            </>
          )}
        </div>
        <div className="relative h-5">
          {/* 轨道 + 填充 */}
          <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-slate-100" />
          <div className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-sky-500 transition-all duration-75" style={fill} />
          {dual ? (
            <>
              <input
                type="range" min={0} max={100} value={lo}
                aria-label={t("最低价", "Min price")}
                onChange={(e) => setLo(Math.min(Number(e.target.value), hi - 4))}
                className="fx-range-thumb absolute inset-0 w-full appearance-none bg-transparent"
              />
              <input
                type="range" min={0} max={100} value={hi}
                aria-label={t("最高价", "Max price")}
                onChange={(e) => setHi(Math.max(Number(e.target.value), lo + 4))}
                className="fx-range-thumb absolute inset-0 w-full appearance-none bg-transparent"
              />
            </>
          ) : (
            <input
              type="range" min={0} max={100} value={v}
              aria-label={t("音量", "Volume")}
              aria-valuenow={v}
              onChange={(e) => setV(Number(e.target.value))}
              className="fx-range-thumb absolute inset-0 w-full appearance-none bg-transparent"
            />
          )}
        </div>
      </div>
      <p className="text-[9px] text-slate-400">
        {t("点一下轨道再按 ← →：键盘天然可调", "Focus the track, press ← →: keyboard works for free")}
      </p>
    </div>
  );
}
