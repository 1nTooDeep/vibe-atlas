import { useI18n } from "../../i18n";

const LOGOS = ["Vercel", "Supabase", "Linear", "Stripe", "Notion", "Figma", "Raycast", "Resend"];

/** Marquee —— 内容 ×2 + translateX(-50%) 无缝循环，hover 暂停，两端渐隐 */
export default function MarqueeDemo() {
  const { t } = useI18n();

  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-3 bg-white pb-10 pt-11">
      <p className="px-5 text-center text-[10px] font-medium uppercase tracking-widest text-slate-400">
        {t("他们都在用", "Trusted by teams at")}
      </p>
      <div
        className="group overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 32px, black calc(100% - 32px), transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 32px, black calc(100% - 32px), transparent)",
        }}
      >
        <div className="fx-marquee flex w-max gap-3 group-hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex gap-3">
              {LOGOS.map((name) => (
                <span
                  key={name}
                  className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-500"
                >
                  <span className="h-2 w-2 rounded-sm bg-slate-300" aria-hidden />
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="px-5 text-center text-[9px] text-slate-400">
        {t("悬停暂停 · 内容 ×2 才无缝 · 32s 一圈", "Hover to pause · content ×2 for a seamless loop · 32s per cycle")}
      </p>
    </div>
  );
}
