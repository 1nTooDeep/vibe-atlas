import { useState } from "react";
import { useI18n } from "../../i18n";

type Kind = "linear" | "radial" | "conic";


/** Gradient Types —— 三种渐变方向切换 + linear 角度滑块 */
export default function GradientTypesDemo() {
  const { t } = useI18n();
  const [kind, setKind] = useState<Kind>("linear");
  const [angle, setAngle] = useState(135);
  const KINDS: { k: Kind; label: string }[] = [
    { k: "linear", label: t("Linear 线性", "Linear") },
    { k: "radial", label: t("Radial 放射", "Radial") },
    { k: "conic", label: t("Conic 锥形", "Conic") },
  ];
  const bg =
    kind === "linear"
      ? `linear-gradient(${angle}deg, #6366f1, #38bdf8)`
      : kind === "radial"
        ? "radial-gradient(circle at 32% 30%, #f472b6, #6366f1 72%)"
        : "conic-gradient(from 0deg, #f59e0b, #ef4444, #8b5cf6, #0ea5e9, #f59e0b)";
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3.5 bg-slate-50 p-4">
      <div className="h-24 w-56 rounded-2xl inset-shadow-2xs transition-all duration-300" style={{ background: bg }} />
      <div className="flex gap-1 rounded-full bg-white p-1 shadow-sm ring-1 ring-slate-200/70">
        {KINDS.map((x) => (
          <button
            key={x.k}
            onClick={() => setKind(x.k)}
            className={`rounded-full px-2 py-1 text-[11px] font-medium transition-colors ${kind === x.k ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-800"}`}
          >
            {x.label}
          </button>
        ))}
      </div>
      {(
        <label className={`flex h-5 items-center gap-2 text-[11px] font-medium text-slate-500 ${kind==="linear"?"":"invisible"}`}>
          {t("角度", "Angle")}
          <input
            type="range" disabled={kind!=="linear"}
            min={0}
            max={360}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="w-36 accent-indigo-500"
          />
          <span className="w-10 tabular-nums">{angle}°</span>
        </label>
      )}
    </div>
  );
}
