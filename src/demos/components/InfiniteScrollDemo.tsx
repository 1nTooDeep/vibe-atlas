import { useEffect, useRef, useState } from "react";
import { useI18n } from "../../i18n";

const PAGE = 8;
const TOTAL = 40;
const line = (i: number) =>
  `10:24:${String(i % 60).padStart(2, "0")}  INFO  req_id=${(78410 + i * 13).toString(36)}  status=200  ${4 + (i * 7) % 38}ms`;

/** Infinite Scroll —— IntersectionObserver 哨兵：滚近底部自动追加下一页 */
export default function InfiniteScrollDemo() {
  const { t } = useI18n();
  const [count, setCount] = useState(PAGE);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  useEffect(() => {
    const root = scrollRef.current;
    const target = sentinelRef.current;
    if (!root || !target) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setLoading((busy) => {
          if (busy) return busy;
          timer.current = window.setTimeout(() => {
            setCount((c) => Math.min(c + PAGE, TOTAL));
            setLoading(false);
          }, 550);
          return true;
        });
      },
      { root, rootMargin: "40px" },
    );
    io.observe(target);
    return () => { io.disconnect(); window.clearTimeout(timer.current); };
  }, []);

  const done = count >= TOTAL;

  return (
    <div className="absolute inset-0 flex flex-col bg-white px-4 pb-10 pt-11">
      <div className="mb-1.5 flex items-center justify-between text-[9px] text-slate-400">
        <span>{t("日志流", "Log stream")}</span>
        <span className="font-mono tabular-nums">{count} / {TOTAL}</span>
      </div>
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto rounded-xl border border-slate-200 bg-[#0d1220] p-2 font-mono text-[8.5px] leading-relaxed text-slate-300">
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="whitespace-nowrap">{line(i)}</div>
        ))}
        {loading &&
          Array.from({ length: 3 }, (_, i) => (
            <div key={`sk-${i}`} className="fx-shimmer my-1 h-2.5 w-3/4 rounded bg-white/10" />
          ))}
        {done ? (
          <div className="py-1.5 text-center text-[9px] text-slate-500">— {t("没有更多了", "No more entries")} —</div>
        ) : (
          <div ref={sentinelRef} className="h-1" />
        )}
      </div>
      <p className="mt-1.5 text-[9px] text-slate-400">
        {t("往下滚：哨兵进入视口 → 自动追加 8 行", "Scroll down: sentinel enters view → 8 rows append")}
      </p>
    </div>
  );
}
