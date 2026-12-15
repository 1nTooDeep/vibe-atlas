import { ArrowRight, Check, Copy, Plus, Search } from "lucide-react";
import { DEMO_REGISTRY } from "../../demos/registry";
import type { GlossaryTerm } from "../../types/glossary";
import { copyTextToClipboard } from "../../utils/clipboard";
import { useI18n } from "../../i18n";
import { useToast } from "../layout/ToastNotification";
import { AnnotationBadge } from "./AnnotationBadge";
import { LazyDemo } from "./LazyDemo";

/** Fuse 命中字段 key → 双语标签 */
const FIELD_LABELS: Record<string, [string, string]> = {
  enName: ["英文术语", "English term"],
  cnName: ["中文名称", "Localized name"],
  colloquialAliases: ["大白话别名", "Plain-word alias"],
  tag: ["标签", "Tag"],
  oneLiner: ["一句话解释", "One-liner"],
  anatomy: ["视觉特征", "Visual cues"],
};

interface Props {
  term: GlossaryTerm;
  annotationsOn: boolean;
  /** 大白话搜索命中的原始字段 key（卡片上提示“为什么命中”） */
  matchedFields?: string[];
  inMixer: boolean;
  onOpenDetail: () => void;
  onToggleMixer: () => void;
}

/** 统一卡片外壳：挂载 Demo 画布 + 渲染标注气泡 + 加入配方 + 复制 Prompt */
export function TermCard({ term, annotationsOn, matchedFields, inMixer, onOpenDetail, onToggleMixer }: Props) {
  const { locale, t } = useI18n();
  const toast = useToast();
  const Demo = DEMO_REGISTRY[term.id];
  // 没有画布（数据里漏了）或画布 chunk 拉取失败时，都退化到同一处占位
  const demoPlaceholder = (
    <div className="grid h-full place-items-center text-xs text-slate-400">
      {t("Demo 施工中 🚧", "Demo under construction 🚧")}
    </div>
  );

  const copyPrompt = async () => {
    const ok = await copyTextToClipboard(term.prompts.basic);
    toast(
      ok
        ? t(`已复制「${term.enName}」基础 Prompt`, `Copied the basic prompt for "${term.enName}"`)
        : t("复制失败，请手动选择文本", "Copy failed — select the text manually"),
    );
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgb(15_23_42/0.04)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgb(15_23_42/0.10)]">
      {/* 画布：h-64 视觉演示区 */}
      <div className={`relative h-64 shrink-0 overflow-hidden border-b border-slate-100 ${term.canvasBgClass ?? "bg-slate-50"}`}>
        {Demo ? (
          <LazyDemo Demo={Demo} fallback={demoPlaceholder} />
        ) : (
          demoPlaceholder
        )}
        {/* 标注层：全局开关开启时显示；关闭时 hover 卡片丝滑显现 */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${annotationsOn ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
        >
          {term.annotations.map((a) => (
            <AnnotationBadge key={a.label} point={a} />
          ))}
        </div>
      </div>

      {/* 文本区：点击打开拆解详情 */}
      <div className="flex cursor-pointer flex-1 flex-col gap-3 p-5" onClick={onOpenDetail}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-base font-bold tracking-tight text-slate-900">{term.cnName}</h3>
            {locale === "zh" && (
              <p className="mt-0.5 truncate font-mono text-xs text-slate-400">{term.enName}</p>
            )}
          </div>
          <span className="shrink-0 max-w-[45%] truncate rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-500">
            {term.tag}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-slate-600">{term.oneLiner}</p>

        {matchedFields && matchedFields.length > 0 && (
          <div className="flex flex-wrap items-center gap-1 text-[10px] font-medium text-sky-700">
            <Search size={10} />
            {t("命中：", "Matched: ")}
            {matchedFields.map((k) => {
              const pair = FIELD_LABELS[k] ?? [k, k];
              return <span key={k}>{t(pair[0], pair[1])}</span>;
            })}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5">
          {term.colloquialAliases.slice(0, 3).map((a) => (
            <span key={a} className="rounded-md bg-slate-50 px-1.5 py-0.5 text-[10px] text-slate-400">
              「{a}」
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-2 border-t border-slate-100 pt-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleMixer();
            }}
            className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              inMixer ? "bg-emerald-600 text-white" : "bg-slate-900 text-white hover:bg-slate-700"
            }`}
          >
            {inMixer ? <Check size={12} /> : <Plus size={12} />}
            {inMixer ? t("已在配方", "In the mix") : t("加入配方", "Add to mix")}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              void copyPrompt();
            }}
            className="flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
          >
            <Copy size={12} /> {t("复制 Prompt", "Copy prompt")}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetail();
            }}
            className="ml-auto flex items-center gap-1 text-xs font-medium text-sky-600 transition-colors hover:text-sky-700"
          >
            {t("拆解详情", "Dissect")} <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </article>
  );
}
