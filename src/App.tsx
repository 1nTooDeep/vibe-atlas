import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "motion/react";
import { SearchX } from "lucide-react";
import { ALL_TERMS, TERM_MAP, TERMS_BY_MODULE } from "./data/all-terms";
import { MODULES } from "./data/modules";
import { isFeatureId } from "./data/features";
import type { FeatureId, GlossaryTerm, ModuleId, ModuleMeta, ViewId } from "./types/glossary";
import { localizeModule, localizeTerm } from "./utils/localize";
import { clearMixerUrlParams, loadInitialMixerState, saveMixerState } from "./utils/mixerStorage";
import { createTermSearch, type TermSearchMatch } from "./utils/search";
import { useI18n } from "./i18n";
import { ToastProvider } from "./components/layout/ToastNotification";
import { TopNavbar } from "./components/layout/TopNavbar";
import { HeroBanner } from "./components/layout/HeroBanner";
import { ModuleIcon } from "./components/layout/ModuleIcon";
import { TermCard } from "./components/glossary/TermCard";
import { FeatureFilterBar } from "./components/glossary/FeatureFilterBar";
import { TermDetailModal } from "./components/glossary/TermDetailModal";
import { PromptMixerDrawer } from "./components/prompt-mixer/PromptMixerDrawer";
import { useInWindow } from "./utils/useInWindow";
import { ChunkBoundary } from "./components/layout/ChunkBoundary";

// 对照实验室 43KB 源码 / 25 个动画舞台：挪到快被看到时再下载
const SceneLibrary = lazy(() => import("./components/scenes/SceneLibrary"));

const VersusPanel = lazy(() =>
  import("./components/glossary/VersusPanel").then((m) => ({ default: m.VersusPanel })),
);

/**
 * App 全局状态中枢：
 * - 视图切换（10 大模块 / 全部 / 对照实验室），与 URL ?module= 同步
 * - 大白话实时搜索（Fuse.js，索引随语言重建），覆盖模块视图
 * - 全局标注开关（关闭后卡片 hover 仍可局部显示）
 * - 术语详情弹窗，与 URL #hash 同步（如 ?module=styles#bento-grid）
 * - Prompt 配方车勾选状态
 * - 渐近式二级分组（模块内按 group 小节渲染）
 */
export default function App() {
  const { locale, t } = useI18n();
  const [view, setView] = useState<ViewId>("all");
  const [query, setQuery] = useState("");
  const [feature, setFeature] = useState<FeatureId | null>(null);
  const [annotations, setAnnotations] = useState(true);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [initialMixer] = useState(loadInitialMixerState);
  const [mixerIds, setMixerIds] = useState<string[]>(initialMixer.ids);
  const [recipeId, setRecipeId] = useState<string | null>(initialMixer.recipeId);
  const [mixerEntity, setMixerEntity] = useState<string>(initialMixer.entity);
  const [mixerOpen, setMixerOpen] = useState<boolean>(
    () => initialMixer.fromUrl && !window.location.hash.replace(/^#/, ""),
  );

  useEffect(() => {
    saveMixerState({ ids: mixerIds, recipeId, entity: mixerEntity });
  }, [mixerIds, recipeId, mixerEntity]);

  // 本地化数据：随语言切换重建
  const localizedModules = useMemo(
    () => MODULES.map((m) => localizeModule(m, locale)),
    [locale],
  );
  const localizedByModule = useMemo(() => {
    const out = {} as Record<ModuleId, GlossaryTerm[]>;
    for (const m of MODULES) {
      out[m.id] = TERMS_BY_MODULE[m.id].map((term) => localizeTerm(term, locale));
    }
    return out;
  }, [locale]);
  const allLocalized = useMemo(() => ALL_TERMS.map((term) => localizeTerm(term, locale)), [locale]);

  // 初始化：解析 ?module=、?feature= 与 #term-id 深链
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const m = params.get("module");
    const initialFeature = params.get("feature");
    if (m && (m === "versus" || m === "scenes" || MODULES.some((mod) => mod.id === m))) setView(m as ViewId);
    // Direct feature links remain meaningful even with an incompatible module parameter.
    if (isFeatureId(initialFeature)) {
      setFeature(initialFeature);
      if (m && !TERMS_BY_MODULE[m as ModuleId]?.some(term => term.features?.includes(initialFeature))) {
        setView("all");
        params.delete("module");
        params.delete("scene");
        window.history.replaceState(null, "", `${window.location.pathname}?${params}${window.location.hash}`);
      }
    }
    const hash = window.location.hash.replace(/^#/, "");
    if (hash && TERM_MAP.has(hash)) {
      setDetailId(hash);
      // Legacy links containing an old module still open the term in its new category.
      if (m && MODULES.some((mod) => mod.id === m) && TERM_MAP.get(hash)!.moduleId !== m) {
        const next = TERM_MAP.get(hash)!.moduleId;
        setView(next);
        if (isFeatureId(initialFeature) && !TERMS_BY_MODULE[next].some(term => term.features?.includes(initialFeature))) setFeature(null);
        const url = new URL(window.location.href);
        if (isFeatureId(initialFeature) && !TERMS_BY_MODULE[next].some(term => term.features?.includes(initialFeature))) url.searchParams.delete("feature");
        url.searchParams.set("module", next);
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
      }
    }
    // 已打开的标签页里粘贴 / 点击深链：同文档 hash 变化也要响应
    // （openDetail/closeDetail 用 replaceState，不会触发 hashchange，无回环）
    const onHash = () => {
      const h = window.location.hash.replace(/^#/, "");
      if (h && TERM_MAP.has(h)) setDetailId(h);
      else if (!h) setDetailId(null);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const changeView = useCallback((v: ViewId) => {
    setView(v);
    setQuery("");
    setFeature(null);
    const params = new URLSearchParams(window.location.search);
    params.delete("feature");
    if (v !== "scenes") params.delete("scene");
    if (v === "all") params.delete("module");
    else params.set("module", v);
    const qs = params.toString();
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`,
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const selectFeature = useCallback((next: FeatureId | null) => {
    setFeature(next);
    const params = new URLSearchParams(window.location.search);
    if (next) {
      params.set("feature", next);
      // Search is global, so selecting a search result's feature may require an All view.
      if (view !== "all" && (view === "versus" || view === "scenes" || !TERMS_BY_MODULE[view].some(term => term.features?.includes(next)))) {
        setView("all");
        params.delete("module");
        params.delete("scene");
      }
    } else params.delete("feature");
    const qs = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view]);

  const openDetail = useCallback((id: string) => {
    setDetailId(id);
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}#${id}`,
    );
  }, []);

  const closeDetail = useCallback(() => {
    setDetailId(null);
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  }, []);

  const toggleMixer = useCallback((id: string) => {
    setMixerIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const clearMixer = useCallback(() => {
    setMixerIds([]);
    setRecipeId(null);
    setMixerEntity("");
    clearMixerUrlParams();
  }, []);

  const search = useMemo(() => createTermSearch(allLocalized, [...ALL_TERMS, ...ALL_TERMS.map(term => localizeTerm(term, "en"))]), [allLocalized]);
  const unfilteredResults = useMemo(() => query.trim() ? search(query) : null, [query, search]);
  const results = useMemo(() => unfilteredResults?.filter(({ term }) => !feature || term.features?.includes(feature)) ?? null, [unfilteredResults, feature]);
  const featureCounts = useMemo(() => {
    const candidates = unfilteredResults ? unfilteredResults.map(r => r.term) : view === "all" ? ALL_TERMS : (view === "versus" || view === "scenes") ? [] : TERMS_BY_MODULE[view];
    const counts: Partial<Record<FeatureId, number>> = {};
    for (const term of candidates) for (const id of term.features ?? []) counts[id] = (counts[id] ?? 0) + 1;
    if (feature && counts[feature] === undefined) counts[feature] = 0;
    return counts;
  }, [unfilteredResults, view, feature]);
  const visibleModules = (view === "all" ? localizedModules : localizedModules.filter(meta => meta.id === view))
    .map(meta => ({ meta, terms: localizedByModule[meta.id].filter(term => !feature || term.features?.includes(feature)) }))
    .filter(({ terms }) => terms.length > 0);
  const detailTerm = useMemo(
    () => (detailId ? (allLocalized.find((term) => term.id === detailId) ?? null) : null),
    [detailId, allLocalized],
  );

  return (
    <ToastProvider>
      <div className="min-h-dvh">
        <TopNavbar
          modules={localizedModules}
          view={view}
          onView={changeView}
          query={query}
          onQuery={setQuery}
          annotations={annotations}
          onAnnotations={() => setAnnotations((a) => !a)}
          resultCount={results?.length ?? null}
        />

        {Object.keys(featureCounts).length > 0 && <FeatureFilterBar selected={feature} counts={featureCounts} onSelect={selectFeature} onMotion={() => changeView("motion")} />}

        {query.trim() === "" && view === "all" && !feature && <HeroBanner onView={changeView} onQuery={setQuery} />}

        <main>
          {results ? (
            <SearchResults
              results={results}
              query={query}
              annotationsOn={annotations}
              mixerIds={mixerIds}
              onOpenDetail={openDetail}
              onToggleMixer={toggleMixer}
              onReset={() => setQuery("")}
              onQuery={setQuery}
              activeFeature={feature}
              onFeatureSelect={selectFeature}
            />
          ) : view === "scenes" ? (
            <ChunkBoundary><Suspense fallback={null}><SceneLibrary onOpenTerm={openDetail} onOpenMixer={() => setMixerOpen(true)} /></Suspense></ChunkBoundary>
          ) : view === "versus" ? (
            <VersusSection />
          ) : (
            <>
              {visibleModules.map(
                ({ meta, terms }) => (
                  <ModuleSection
                    key={meta.id}
                    meta={meta}
                    terms={terms}
                    activeFeature={feature}
                    onFeatureSelect={selectFeature}
                    annotationsOn={annotations}
                    mixerIds={mixerIds}
                    onOpenDetail={openDetail}
                    onToggleMixer={toggleMixer}
                  />
                ),
              )}
              {view === "all" && !feature && <VersusSection />}
            </>
          )}
        </main>

        <footer className="border-t border-slate-200/70 py-10">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
            <p className="font-serif text-sm italic text-slate-400">
              {t("VibeAtlas — 把「我想要那种感觉」翻译成 AI 能执行的术语。", "VibeAtlas — translating “I want that vibe” into terms AI can execute.")}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {t("纯静态 · 数据全部本地 · Vite + React 19 + Tailwind CSS v4", "Static · all-local data · Vite + React 19 + Tailwind CSS v4")}
            </p>
          </div>
        </footer>

        <PromptMixerDrawer
          open={mixerOpen}
          inlineOnMobile={view === "scenes" && !results}
          onOpenChange={setMixerOpen}
          selectedIds={mixerIds}
          recipeId={recipeId}
          onRecipeChange={setRecipeId}
          entity={mixerEntity}
          onEntityChange={setMixerEntity}
          onRemove={toggleMixer}
          onClear={clearMixer}
          onAddMany={(ids) =>
            setMixerIds((prev) => [...prev, ...ids.filter((id) => !prev.includes(id))])
          }
        />

        <AnimatePresence>
          {detailTerm && <TermDetailModal key="term-detail" term={detailTerm} onClose={closeDetail} />}
        </AnimatePresence>
      </div>
    </ToastProvider>
  );
}

/* ================= 区块组件 ================= */

/** 对照实验室的挂载门：滚到附近才下载并挂载，首屏不带它 */
function VersusSection() {
  const { ref, inWindow } = useInWindow<HTMLDivElement>(200);
  return (
    <div ref={ref}>
      {inWindow && (
        <ChunkBoundary>
          <Suspense fallback={null}>
            <VersusPanel />
          </Suspense>
        </ChunkBoundary>
      )}
    </div>
  );
}

interface SectionHandlers {
  annotationsOn: boolean;
  mixerIds: string[];
  onOpenDetail: (id: string) => void;
  onToggleMixer: (id: string) => void;
  activeFeature: FeatureId | null;
  onFeatureSelect: (feature: FeatureId | null) => void;
}

/** A wide-only group can fill two half-width slots instead of leaving empty columns. */
function demoGridClass(terms: GlossaryTerm[]) {
  const onlyLarge = terms.some((term) => term.demoSize === "wide") &&
    terms.every((term) => term.demoSize && term.demoSize !== "compact");
  return `grid gap-5 md:grid-cols-2 ${onlyLarge ? "xl:grid-cols-4" : "xl:grid-cols-3"}`;
}

/** 模块区块：按 group 渐近式二级分组（如 3.1 / 3.2 小节） */
function ModuleSection({
  meta,
  terms,
  annotationsOn,
  mixerIds,
  onOpenDetail,
  onToggleMixer,
  activeFeature,
  onFeatureSelect,
}: {
  meta: ModuleMeta;
  terms: GlossaryTerm[];
} & SectionHandlers) {
  const { t } = useI18n();
  const groups = useMemo(() => {
    const map = new Map<string, GlossaryTerm[]>();
    for (const term of terms) {
      const arr = map.get(term.group) ?? [];
      arr.push(term);
      map.set(term.group, arr);
    }
    return [...map.entries()];
  }, [terms]);

  return (
    <section id={`module-${meta.id}`} className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
      <header className="flex flex-wrap items-end justify-between gap-3 pb-5 pt-10">
        <div className="flex items-start gap-4">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-slate-900 text-sky-400 shadow-sm">
            <ModuleIcon name={meta.icon} size={20} />
          </div>
          <div>
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="font-serif text-base italic text-slate-300">{meta.no}</span>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">{meta.name}</h2>
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400">{meta.enName}</span>
            </div>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500">{meta.description}</p>
          </div>
        </div>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-500">
          {t(`${terms.length} 个术语`, `${terms.length} terms`)}
        </span>
      </header>

      {groups.map(([groupName, items], gi) => (
        <div key={groupName}>
          {/* 二级分组小节头：渐近式编号 3.1 / 3.2 */}
          <div className="flex items-center gap-3 pb-4 pt-6">
            <span className="font-mono text-xs text-slate-300 dark:text-slate-600">
              {meta.no}.{gi + 1}
            </span>
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">{groupName}</h3>
            <span className="h-px flex-1 bg-slate-200/80 dark:bg-white/10" />
            <span className="text-[10px] tabular-nums text-slate-400">{items.length}</span>
          </div>
          <div className={demoGridClass(items)}>
            {items.map((term) => (
              <TermCard
                key={term.id}
                term={term}
                annotationsOn={annotationsOn}
                inMixer={mixerIds.includes(term.id)}
                onOpenDetail={() => onOpenDetail(term.id)}
                onToggleMixer={() => onToggleMixer(term.id)}
                activeFeature={activeFeature}
                onFeatureSelect={onFeatureSelect}
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

function SearchResults({
  results,
  query,
  annotationsOn,
  mixerIds,
  onOpenDetail,
  onToggleMixer,
  onReset,
  onQuery,
  activeFeature,
  onFeatureSelect,
}: {
  results: TermSearchMatch[];
  query: string;
  onReset: () => void;
  onQuery: (query: string) => void;
} & SectionHandlers) {
  const { t } = useI18n();
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-2 pb-3 pt-6 sm:pt-8">
        <h2 className="flex flex-wrap items-baseline gap-2 text-lg font-bold text-slate-900">
          {t("搜索结果", "Search results")}
          <span className="whitespace-nowrap text-sm font-medium text-slate-500" role="status">
            {t(`${results.length} 个术语`, `${results.length} terms`)}
          </span>
        </h2>
        <button
          onClick={onReset}
          className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-slate-300"
        >
          {t("清空搜索", "Clear search")}
        </button>
      </header>
      {results.length > 0 && (
        <div className="mb-4">
          <p className="mb-2 text-xs text-slate-500">{t("按名称、描述和视觉特征匹配 · 本地搜索", "Matched by name, description and visual cues · local search")}</p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="shrink-0 text-xs font-medium text-slate-500">{t("优先查看", "Start with")}</span>
            {results.slice(0,3).map(({term}, index) => (
              <button key={term.id} type="button" onClick={() => onOpenDetail(term.id)}
                className={`inline-flex min-h-11 min-w-0 max-w-full items-center gap-1.5 rounded-xl border px-3 py-1.5 text-left text-xs font-medium focus-visible:outline-2 focus-visible:outline-sky-600 sm:min-h-9 ${index === 0 ? "border-sky-200 bg-sky-50 text-sky-800" : "border-slate-200 bg-white text-slate-600 hover:border-sky-300"}`}>
                <span className="min-w-0 break-words">{term.cnName}{term.cnName !== term.enName && <span className="ml-1.5 font-normal opacity-80">{term.enName}</span>}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {results.length === 0 ? (
        <div className="grid place-items-center rounded-3xl border border-dashed border-slate-300 bg-white/60 px-4 py-16 text-center">
          <SearchX size={28} className="text-slate-300" />
          <p className="mt-3 max-w-full break-all text-sm font-medium text-slate-600">
            {t(`没有匹配「${query}」的术语`, `No terms match “${query}”`)}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {t("试试大白话：毛玻璃 / 小红点 / 灰色占位 / 侧边抽屉 / 吸顶", "Try plain words: frosted glass / red dot / gray placeholder / side drawer / sticky")}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {[t("选中文字后弹出工具栏", "Show a toolbar when I select text"), t("鼠标放上去显示说明", "Show a hint on hover"), t("筛选日期后图表一起更新", "Update charts when dates change")].map(example => (
              <button key={example} type="button" onClick={() => { onFeatureSelect(null); onQuery(example); }}
                className="min-h-11 rounded-full border border-slate-200 bg-white px-3 text-xs text-slate-600 hover:border-sky-400 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-sky-600">
                {example}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className={demoGridClass(results.map(({ term }) => term))}>
          {results.map((r) => (
            <TermCard
              key={r.term.id}
              term={r.term}
              annotationsOn={annotationsOn}
              matchedFields={r.matchedFieldKeys}
              inMixer={mixerIds.includes(r.term.id)}
              onOpenDetail={() => onOpenDetail(r.term.id)}
              onToggleMixer={() => onToggleMixer(r.term.id)}
              activeFeature={activeFeature}
              onFeatureSelect={onFeatureSelect}
            />
          ))}
        </div>
      )}
    </section>
  );
}
