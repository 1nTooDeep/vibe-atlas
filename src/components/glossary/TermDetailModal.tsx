import { AlertTriangle, Brain, CheckCircle2, Code2, Copy, Link2, Shapes, Sparkles, Terminal, X } from "lucide-react";
import { useEffect } from "react";
import { motion } from "motion/react";
import { FEATURES } from "../../data/features";
import { MODULE_MAP } from "../../data/modules";
import type { GlossaryTerm } from "../../types/glossary";
import { localizeModule } from "../../utils/localize";
import { copyTextToClipboard } from "../../utils/clipboard";
import { useI18n } from "../../i18n";
import { useToast } from "../layout/ToastNotification";

interface Props {
  term: GlossaryTerm;
  onClose: () => void;
}

/**
 * 解剖详情弹窗：中英文标题 → 大白话说明 → 后端类比 →
 * 适用场景与避坑指南 → 核心特征 → CSS 代码块 → 两档 Prompt 一键复制。
 *
 * 配色规范：「中性表面 + 语义点缀」——去掉大面积高饱和糖果底色，
 * Light/Dark 双主题（dark: 跟随系统 prefers-color-scheme）。
 */
export function TermDetailModal({ term, onClose }: Props) {
  const { locale, t } = useI18n();
  const toast = useToast();
  const meta = localizeModule(MODULE_MAP[term.moduleId], locale);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const copy = async (text: string, label: string) => {
    const ok = await copyTextToClipboard(text);
    toast(ok ? t(`已复制${label}`, `Copied ${label}`) : t("复制失败，请手动选择文本", "Copy failed — select the text manually"));
  };

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={term.cnName}
    >
      <motion.div
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-[#111622]"
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
      >
        {/* 头部 */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-6 py-5 dark:border-white/10 dark:from-white/[0.06] dark:to-transparent">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-slate-900 px-2.5 py-1 text-[10px] font-semibold text-sky-400 dark:bg-white/10 dark:text-indigo-300">
                {meta.no} {meta.name}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-500 dark:bg-white/10 dark:text-slate-400">
                {term.tag}
              </span>
            </div>
            <h3 className="mt-2.5 text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">
              {term.cnName}
              {locale === "zh" && (
                <span className="ml-2 font-mono text-base font-medium text-slate-400 dark:text-slate-500">{term.enName}</span>
              )}
            </h3>
          </div>
          <div className="flex shrink-0 gap-2">
          <button
            onClick={() =>
              void copy(
                `${window.location.origin}${window.location.pathname}#${term.id}`,
                t("词条链接", "the term link"),
              )
            }
            aria-label={t("复制链接", "Copy link")}
            title={t("复制链接", "Copy link")}
            className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 text-slate-400 transition hover:border-slate-300 hover:text-slate-700 dark:border-white/10 dark:text-slate-500 dark:hover:border-white/20 dark:hover:text-slate-300"
          >
            <Link2 size={15} />
          </button>
          <button
            onClick={onClose}
            aria-label="关闭"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-400 transition hover:border-slate-300 hover:text-slate-700 dark:border-white/10 dark:text-slate-500 dark:hover:border-white/20 dark:hover:text-slate-300"
          >
            <X size={16} />
          </button>
          </div>
        </div>

        {/* 内容 */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">{term.oneLiner}</p>
          {term.features?.length ? <section className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-white/10 dark:bg-white/[0.04]">
            {term.features.map(id => <a key={id} href={`?feature=${id}`} className="inline-flex min-h-11 items-center rounded-full border border-sky-200 bg-sky-50 px-3 text-xs font-semibold text-sky-800 focus-visible:outline-2 focus-visible:outline-sky-600">{t(FEATURES[id].zh, FEATURES[id].en)}</a>)}
            {term.features.includes("transition-animation") && <a href="?module=motion" className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-sky-700 hover:underline focus-visible:outline-2 focus-visible:outline-sky-600 dark:text-sky-300">{t("06 动效与反馈 · 动画原则", "06 Motion & Feedback · principles")} <Link2 size={13} aria-hidden="true"/></a>}
          </section> : null}

          {/* 后端类比：中性底 + 左侧 3px 靛蓝强调竖线 */}
          {term.backendAnalogy && (
            <section className="mt-5 rounded-2xl border border-l-[3px] border-slate-200 border-l-indigo-600 bg-slate-50 p-4 dark:border-white/10 dark:border-l-indigo-400 dark:bg-white/[0.04]">
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                <Brain size={14} /> {t("给后端的理解捷径", "A shortcut for backend minds")}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{term.backendAnalogy}</p>
            </section>
          )}

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {/* 适用场景：中性卡片，语义色只保留在图标与标题 */}
            <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={14} /> {t("适用场景", "When to use")}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{term.whenToUse}</p>
            </section>
            <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
                <AlertTriangle size={14} /> {t("避坑指南", "Pitfalls")}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{term.pitfalls}</p>
            </section>
          </div>

          <section className="mt-5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
              <Shapes size={14} /> {t("核心视觉特征", "Core visual cues")}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {term.anatomy.map((a) => (
                <span
                  key={a}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                >
                  {a}
                </span>
              ))}
            </div>
          </section>

          {term.cssSnippet && (
            <section className="mt-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <Code2 size={14} /> {t("核心 CSS / Tailwind 参考", "Core CSS / Tailwind reference")}
                </div>
                <button
                  onClick={() => void copy(term.cssSnippet!, t("CSS 片段", "the CSS snippet"))}
                  className="flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-500 transition hover:bg-slate-200 dark:bg-white/10 dark:text-slate-400 dark:hover:bg-white/20"
                >
                  <Copy size={11} /> {t("复制", "Copy")}
                </button>
              </div>
              {/* Dark 模式下代码块比 #111622 面板更深，拉出层级 */}
              <pre className="mt-2.5 overflow-x-auto rounded-2xl bg-[#090D16] p-4 font-mono text-xs leading-relaxed text-slate-200">
                <code>{term.cssSnippet}</code>
              </pre>
            </section>
          )}

          <section className="mt-5 pb-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
              <Terminal size={14} /> {t("直接抄走的 Agent Prompt", "Agent prompts, ready to steal")}
            </div>
            <div className="mt-2.5 grid gap-3 md:grid-cols-2">
              {[
                {
                  label: t("基础版 · 一句话描述", "Basic · one-liner"),
                  text: term.prompts.basic,
                  accent: "border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.03]",
                },
                {
                  label: t("进阶版 · 含响应式 / 无障碍 / 微交互", "Pro · responsive / a11y / micro-interactions"),
                  text: term.prompts.pro,
                  accent: "border-sky-200 bg-sky-50/50 dark:border-sky-400/20 dark:bg-sky-400/[0.06]",
                },
              ].map((p) => (
                <div key={p.label} className={`flex flex-col rounded-2xl border p-4 ${p.accent}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1 text-[11px] font-bold text-slate-600 dark:text-slate-400">
                      <Sparkles size={12} className="shrink-0 text-sky-500 dark:text-sky-400" />
                      {p.label}
                    </span>
                    <button
                      onClick={() => void copy(p.text, p.label.split(" ·")[0])}
                      className="flex shrink-0 items-center gap-1 rounded-full bg-slate-900 px-2.5 py-1 text-[10px] font-medium text-white transition hover:bg-slate-700 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                    >
                      <Copy size={11} /> {t("复制", "Copy")}
                    </button>
                  </div>
                  <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{p.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
