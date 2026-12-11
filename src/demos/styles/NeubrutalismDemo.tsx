import { useState } from "react";

/** Neubrutalism —— 粗黑描边 + 实色错影（hover 位移贴压 / active 完全贴合） */
export default function NeubrutalismDemo() {
  const [poked, setPoked] = useState(false);
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-5 bg-[#fef3c7]">
      <button
        onClick={() => setPoked((p) => !p)}
        className={`fx-brutal bg-[#f472b6] px-5 py-3 text-sm font-black tracking-wide text-slate-900 transition-transform duration-200 ${poked ? "-rotate-2" : "rotate-0"}`}
      >
        CLICK ME
      </button>
      <div className="fx-brutal bg-white px-5 py-3 text-sm font-black tracking-wide text-slate-900">SHADOW</div>
      <div className="fx-brutal bg-[#4ade80] px-5 py-3 text-sm font-black tracking-wide text-slate-900">SOLID</div>
    </div>
  );
}
