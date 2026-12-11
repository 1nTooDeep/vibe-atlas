import { useI18n } from "../../i18n";

/** Retro Terminal —— 黑绿 CRT：等宽 + 直角 + 辉光 + 扫描线 + 闪烁光标 */
export default function RetroTerminalDemo() {
  const { t } = useI18n();

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#051405] p-3 font-mono">
      {/* 扫描线覆盖层 */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: "repeating-linear-gradient(to bottom, transparent 0 2px, rgb(0 0 0 / .22) 2px 4px)",
        }}
      />
      <div className="flex h-full flex-col rounded-none border-2 border-[#1d5c2a] p-3">
        <div className="flex items-center justify-between border-b border-[#1d5c2a] pb-1.5 text-[10px] text-[#86efac]/70">
          <span className="text-[#4ade80]" style={{ textShadow: "0 0 8px rgb(74 222 128 / .6)" }}>
            root@vibe:~$
          </span>
          <span className="text-[#86efac]/40">tty01 · 80×24</span>
        </div>
        <div className="mt-2 space-y-1 text-[11px] leading-relaxed">
          <p className="text-[#86efac]/70">$ vibe deploy --prod</p>
          <p className="text-[#4ade80]" style={{ textShadow: "0 0 8px rgb(74 222 128 / .6)" }}>
            [ OK ] build 42s
          </p>
          <p className="text-[#4ade80]" style={{ textShadow: "0 0 8px rgb(74 222 128 / .6)" }}>
            [ OK ] checks 12/12
          </p>
          <p className="text-[#fbbf24]">[WARN] storage 90%</p>
          <p className="text-[#86efac]/70">
            $ {t("状态", "status")}
            <span className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 animate-pulse bg-[#4ade80]" />
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between text-[9px] text-[#86efac]/40">
          <span>MEM 38% CPU 12%</span>
          <span className="text-[#fbbf24]">LAT 12ms</span>
        </div>
      </div>
    </div>
  );
}
