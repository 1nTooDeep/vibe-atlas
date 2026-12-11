import { useRef } from "react";
import { useI18n } from "../../i18n";

/** Spotlight Card —— 径向光斑跟随鼠标：只写 CSS 变量，零重渲染 */
export default function SpotlightCardDemo() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <div className="absolute inset-0 grid place-items-center bg-[#0b1020] p-5">
      <div
        ref={ref}
        onMouseMove={onMove}
        className="relative w-full max-w-[260px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5"
        style={{ "--x": "50%", "--y": "40%" } as React.CSSProperties}
      >
        {/* 光斑层：radial-gradient 跟随 --x/--y */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(200px circle at var(--x) var(--y), rgb(56 189 248 / 0.16), transparent 65%)",
          }}
        />
        <div className="relative">
          <div className="text-[10px] font-semibold uppercase tracking-widest text-sky-400">Deploy</div>
          <div className="mt-1.5 text-sm font-bold text-slate-100">
            {t("预览环境已就绪", "Preview is ready")}
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
            {t("移动鼠标，光斑跟着你走", "Move the mouse — the glow follows")}
          </p>
          <div className="mt-3 flex gap-1.5">
            <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-[9px] font-medium text-emerald-300">
              {t("构建通过", "Build passed")}
            </span>
            <span className="rounded-full bg-white/5 px-2 py-0.5 font-mono text-[9px] text-slate-400">42s</span>
          </div>
        </div>
      </div>
    </div>
  );
}
