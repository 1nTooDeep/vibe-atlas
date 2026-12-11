import { useState } from "react";
import { useI18n } from "../../i18n";

const PALETTES = [
  { name: "Sky", css: "linear-gradient(90deg, #0ea5e9, #6366f1, #ec4899)" },
  { name: "Sunset", css: "linear-gradient(90deg, #f59e0b, #ef4444, #a855f7)" },
  { name: "Forest", css: "linear-gradient(90deg, #059669, #0d9488, #0284c7)" },
];

/** Gradient Text —— background-clip: text：换配色 + 流动动画 */
export default function GradientTextDemo() {
  const { t } = useI18n();
  const [p, setP] = useState(0);
  const [flow, setFlow] = useState(true);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white p-4 pb-10 pt-11">
      <h4
        className={`text-center text-3xl font-black tracking-tight ${flow ? "fx-gradient-flow" : ""}`}
        style={{
          backgroundImage: PALETTES[p].css,
          backgroundSize: flow ? "200% 100%" : "100% 100%",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        {t("让想法直接上线", "Ship ideas instantly")}
      </h4>
      <p className="text-[10px] text-slate-400">
        {t("正文永远纯色——渐变只给标题", "Body stays solid — gradients are for headlines")}
      </p>
      <div className="flex items-center gap-2">
        {PALETTES.map((pal, i) => (
          <button
            key={pal.name}
            onClick={() => setP(i)}
            aria-label={pal.name}
            className={`h-6 w-10 rounded-full transition ${p === i ? "ring-2 ring-slate-800 ring-offset-2" : "opacity-60 hover:opacity-100"}`}
            style={{ background: pal.css }}
          />
        ))}
        <button
          role="switch"
          aria-checked={flow}
          onClick={() => setFlow((f) => !f)}
          className={`ml-1 rounded-full px-2.5 py-1 text-[9px] font-medium transition ${flow ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-500"}`}
        >
          {t("流动", "Flow")}
        </button>
      </div>
    </div>
  );
}
