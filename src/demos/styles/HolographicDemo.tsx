import { useRef } from "react";
import { useI18n } from "../../i18n";

/** Holographic Foil —— conic 彩虹膜随指针倾斜流动：只写 CSS 变量 */
export default function HolographicDemo() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${-py * 14}deg`);
    el.style.setProperty("--ry", `${px * 14}deg`);
    el.style.setProperty("--angle", `${120 + px * 160}deg`);
    el.style.setProperty("--mx", `${50 + px * 60}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="absolute inset-0 grid place-items-center bg-[#0b1020] p-4 pb-10 pt-11" style={{ perspective: "600px" }}>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="relative w-52 overflow-hidden rounded-2xl border border-white/15 p-4 transition-transform duration-150"
        style={{
          transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
          background: "linear-gradient(150deg, #1e1b4b, #172554)",
          "--angle": "120deg",
          "--mx": "50%",
        } as React.CSSProperties}
      >
        {/* 虹彩膜 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background:
              "conic-gradient(from var(--angle) at var(--mx) 50%, #f87171, #fbbf24, #34d399, #38bdf8, #a78bfa, #f87171)",
            mixBlendMode: "color-dodge",
          }}
        />
        <div className="relative">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold uppercase tracking-widest text-amber-300">Member</span>
            <span className="text-[9px] text-white/50">№ 0042</span>
          </div>
          <div className="mt-5 font-mono text-sm tracking-widest text-white/90">•••• 8841</div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-[10px] font-semibold text-white/80">PRO · 2026</span>
            <span className="text-[8.5px] text-white/40">{t("移动鼠标看闪膜", "Move to see the foil")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
