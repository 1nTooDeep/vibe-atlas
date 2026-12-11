import { useRef } from "react";
import { useI18n } from "../../i18n";

const CARDS = [
  "from-sky-500 to-cyan-400",
  "from-violet-500 to-fuchsia-400",
  "from-emerald-500 to-teal-400",
  "from-amber-500 to-orange-400",
  "from-rose-500 to-pink-400",
];

/** Scroll Snap —— 横向吸附轮播：鼠标拖拽（拖动期松吸附，松手吸附最近卡） + 触控原生滑动 */
export default function ScrollSnapDemo() {
  const { t } = useI18n();
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0 });

  /** 吸附到距离当前视口中心最近的卡片中心（吸附关闭状态下的平滑滚动，不受浏览器打断） */
  const snapToNearest = () => {
    const el = rail.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    for (const child of Array.from(el.children) as HTMLElement[]) {
      const cc = child.offsetLeft + child.offsetWidth / 2;
      const d = Math.abs(cc - center);
      if (d < bestDist) {
        bestDist = d;
        best = cc;
      }
    }
    el.scrollTo({ left: Math.max(0, best - el.clientWidth / 2), behavior: "smooth" });
    // 滚动结束后恢复 CSS 吸附（scrollend 优先，超时兜底）
    let restored = false;
    const restore = () => {
      if (restored) return;
      restored = true;
      el.style.scrollSnapType = "";
    };
    el.addEventListener("scrollend", restore, { once: true });
    window.setTimeout(restore, 800);
  };

  return (
    <div className="absolute inset-0 bg-white">
      <div
        ref={rail}
        className="no-scrollbar flex h-full cursor-grab snap-x snap-mandatory items-center gap-3 overflow-x-auto select-none active:cursor-grabbing"
        onPointerDown={(e) => {
          // 鼠标启用拖拽；触屏走原生滑动 + 原生吸附
          if (e.pointerType !== "mouse") return;
          drag.current = { active: true, startX: e.clientX, startScroll: rail.current?.scrollLeft ?? 0 };
          rail.current?.setPointerCapture(e.pointerId);
          // 拖动期间关闭 CSS 吸附，让内容完全跟手
          if (rail.current) rail.current.style.scrollSnapType = "none";
        }}
        onPointerMove={(e) => {
          if (!drag.current.active || !rail.current) return;
          rail.current.scrollLeft = drag.current.startScroll - (e.clientX - drag.current.startX);
        }}
        onPointerUp={() => {
          if (!drag.current.active) return;
          drag.current.active = false;
          snapToNearest(); // 松手：吸附回最近的卡片（结束后再恢复 CSS 吸附）
        }}
        onPointerCancel={() => {
          drag.current.active = false;
          if (rail.current) rail.current.style.scrollSnapType = "";
        }}
      >
        {/* 两端对称占位：让首尾卡片也能居中吸附 */}
        <div className="w-28 shrink-0" aria-hidden />
        {CARDS.map((c, i) => (
          <div
            key={i}
            className={`flex h-36 w-44 shrink-0 snap-center flex-col justify-between rounded-2xl bg-gradient-to-br p-3.5 text-white shadow-md ${c}`}
          >
            <span className="text-[10px] font-semibold uppercase tracking-wider text-white/70">
              {t("章节", "Chapter")} {i + 1}
            </span>
            <div>
              <div className="text-lg font-black">0{i + 1}</div>
              <div className="text-[10px] text-white/80">
                {t("松手自动吸附到这张卡", "Release to snap to this card")}
              </div>
            </div>
          </div>
        ))}
        <div className="w-28 shrink-0" aria-hidden />
      </div>
      <div className="pointer-events-none absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-1">
        {CARDS.map((_, i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-slate-300" />
        ))}
      </div>
      <span className="pointer-events-none absolute right-3 top-2.5 text-[9px] text-slate-300">
        {t("← 按住拖动 · 松手吸附 →", "← Drag · release to snap →")}
      </span>
    </div>
  );
}
