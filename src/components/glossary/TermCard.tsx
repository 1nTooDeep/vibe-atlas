import { ArrowRight, Check, Copy, Maximize2, Plus, Search } from "lucide-react";
import { useState } from "react";
import type { FeatureId, GlossaryTerm } from "../../types/glossary";
import { FEATURES } from "../../data/features";
import { copyTextToClipboard } from "../../utils/clipboard";
import { useI18n } from "../../i18n";
import { useToast } from "../layout/ToastNotification";
import { DemoStage, ExpandedDemo, DEMO_LAYOUT } from "./DemoStage";

/** Fuse 命中字段 key → 双语标签 */
const FIELD_LABELS: Record<string, [string, string]> = {
  enName: ["英文术语", "English term"],
  cnName: ["中文名称", "Localized name"],
  colloquialAliases: ["大白话别名", "Plain-word alias"],
  tag: ["标签", "Tag"],
  oneLiner: ["一句话解释", "One-liner"],
  anatomy: ["视觉特征", "Visual cues"],
  features: ["特性", "Feature"],
  whenToUse: ["适用场景", "Use case"],
  searchIntent: ["描述场景", "Described behavior"],
};

interface Props {
  term: GlossaryTerm;
  annotationsOn: boolean;
  /** 大白话搜索命中的原始字段 key（卡片上提示“为什么命中”） */
  matchedFields?: string[];
  inMixer: boolean;
  onOpenDetail: () => void;
  onToggleMixer: () => void;
  activeFeature: FeatureId | null;
  onFeatureSelect: (feature: FeatureId | null) => void;
}

/** 统一卡片外壳：挂载 Demo 画布 + 渲染标注气泡 + 加入配方 + 复制 Prompt */
export function TermCard({ term, annotationsOn, matchedFields, inMixer, onOpenDetail, onToggleMixer, activeFeature, onFeatureSelect }: Props) {
  const { locale, t } = useI18n();
  const toast = useToast();
  const size = term.demoSize ?? "compact";
  const layout = DEMO_LAYOUT[size];
  const [expanded, setExpanded] = useState(false);

  const copyPrompt = async () => {
    const ok = await copyTextToClipboard(term.prompts.basic);
    toast(
      ok
        ? t(`已复制「${term.enName}」基础 Prompt`, `Copied the basic prompt for "${term.enName}"`)
        : t("复制失败，请手动选择文本", "Copy failed — select the text manually"),
    );
  };

  return (
    <article data-term-id={term.id} data-demo-size={size} className={`group min-w-0 flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgb(15_23_42/0.04)] transition-shadow duration-200 hover:shadow-[0_12px_40px_rgb(15_23_42/0.10)] ${layout.span}`}>
      {size !== "compact" && (
        <div className="flex min-w-0 items-center justify-between gap-2 border-b border-slate-100 bg-white px-4 py-2">
          <span className="text-[11px] font-medium text-slate-500">{size === "showcase" ? t("完整演示", "Showcase") : t("宽幅演示", "Wide demo")}</span>
          <button type="button" onClick={() => setExpanded(true)} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-sky-600">
            <Maximize2 size={14} /> {t("展开演示", "Expand demo")}
          </button>
        </div>
      )}
      <DemoStage term={term} annotationsOn={annotationsOn} className={`${layout.height} shrink-0 border-b border-slate-100`} />
      {expanded && <ExpandedDemo term={term} annotationsOn={annotationsOn} onClose={() => setExpanded(false)} />}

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

        {term.features?.length ? <div className="flex flex-wrap items-center gap-1.5">
          {term.features.map(id => (
            <button key={id} type="button" aria-pressed={activeFeature === id}
              onClick={event => { event.stopPropagation(); onFeatureSelect(activeFeature === id ? null : id); }}
              className={`relative isolate inline-flex h-11 items-center rounded-full px-2.5 text-xs font-semibold before:absolute before:pointer-events-none before:inset-x-0 before:inset-y-2 before:-z-10 before:rounded-full before:border before:content-[''] focus-visible:outline-2 focus-visible:outline-sky-600 sm:h-7 sm:before:inset-y-0 ${activeFeature === id ? "before:border-sky-600 before:bg-sky-600 text-white" : "before:border-sky-200 before:bg-sky-50 text-sky-800 hover:before:border-sky-300"}`}>
              {t(FEATURES[id].zh, FEATURES[id].en)}
            </button>
          ))}
        </div> : null}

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
