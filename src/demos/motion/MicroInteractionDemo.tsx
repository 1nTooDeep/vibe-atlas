import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Heart } from "lucide-react";
import { useI18n } from "../../i18n";

/** Micro-interaction —— 复制形变绿勾 + 点赞粒子爆开 */
export default function MicroInteractionDemo() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const [likes, setLikes] = useState(128);
  const [burst, setBurst] = useState(0);

  const doCopy = () => {
    if (copied) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const doLike = () => {
    setLikes((l) => l + 1);
    setBurst((b) => b + 1);
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-white">
      <div className="flex items-center gap-6">
        {/* 复制：图标形变绿勾 */}
        <button
          onClick={doCopy}
          aria-label={t("复制", "Copy")}
          className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-medium text-slate-600 transition hover:border-slate-300"
        >
          <span className="relative grid h-4 w-4 place-items-center">
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 18 }}
                >
                  <Check size={15} className="text-emerald-500" />
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 18 }}
                >
                  <Copy size={14} />
                </motion.span>
              )}
            </AnimatePresence>
          </span>
          {copied ? t("已复制！", "Copied!") : t("复制配置", "Copy config")}
        </button>

        {/* 点赞：爱心弹跳 + 粒子爆开 */}
        <button onClick={doLike} aria-label={t("点赞", "Like")} className="relative">
          <motion.span
            key={likes}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 14 }}
            className="grid h-11 w-11 place-items-center rounded-full border border-rose-200 text-rose-500"
          >
            <Heart size={18} className="fill-current" />
          </motion.span>
          {burst > 0 && (
            <AnimatePresence>
              {[...Array(6)].map((_, i) => (
                <motion.span
                  key={`${burst}-${i}`}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{
                    x: Math.cos((i / 6) * Math.PI * 2) * 26,
                    y: Math.sin((i / 6) * Math.PI * 2) * 26,
                    opacity: 0,
                    scale: 0.4,
                  }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="pointer-events-none absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-400"
                />
              ))}
            </AnimatePresence>
          )}
        </button>
        <span className="text-sm font-bold tabular-nums text-slate-700">{likes}</span>
      </div>
      <p className="text-[10px] text-slate-400">
        {t("200ms 情感化反馈 · 图标形变 / 粒子爆开", "200ms of delight · icon morphs / particles burst")}
      </p>
    </div>
  );
}
