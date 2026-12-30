import { Check, ClipboardCopy, Eraser, FileCode2, FlaskConical, Share2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo } from "react";
import { ALL_TERMS } from "../../data/all-terms";
import { RECIPES } from "../../data/recipes";
import type { GlossaryTerm, PromptRecipe } from "../../types/glossary";
import { localizeRecipe, localizeTerms } from "../../utils/localize";
import { copyTextToClipboard } from "../../utils/clipboard";
import { buildMixerShareUrl } from "../../utils/mixerStorage";
import { useI18n } from "../../i18n";
import { useToast } from "../layout/ToastNotification";

interface Props {
  open: boolean;
  inlineOnMobile?: boolean;
  onOpenChange: (open: boolean) => void;
  selectedIds: string[];
  recipeId: string | null;
  onRecipeChange: (id: string | null) => void;
  /** 业务实体：这张页面管的是什么数据 */
  entity: string;
  onEntityChange: (entity: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  /** 选中配方场景后自动带出推荐词条 */
  onAddMany: (ids: string[]) => void;
}

type Translate = (zh: string, en: string) => string;

/** 全站配方用过的推荐词条：切换场景时用它清掉上一个场景带进来的词条，避免场景错位 */
const RECIPE_TERM_IDS = new Set(RECIPES.flatMap((r) => r.suggestedTermIds));

/** 合成结构化 Agent Prompt：场景 + 业务实体 + 视觉词汇清单 + 全局要求 + 反向约束 */
export function buildPrompt(
  selected: GlossaryTerm[],
  recipe: PromptRecipe | null,
  entity: string,
  t: Translate,
): string {
  // 场景内的词条与用户手动补的词条分区列出：后者标注为补充，冲突时舍弃
  const inScenario = recipe ? new Set(recipe.suggestedTermIds) : null;
  const primary = inScenario ? selected.filter((term) => inScenario.has(term.id)) : selected;
  const extra = inScenario ? selected.filter((term) => !inScenario.has(term.id)) : [];

  const lines: string[] = [
    t(
      "你是我的一线前端 Agent。请严格按照下面的视觉词汇与要求为我构建界面。",
      "You are my front-end agent. Build the interface strictly following the visual vocabulary and requirements below.",
    ),
    "",
    t("【场景】", "[Scenario]"),
    recipe
      ? recipe.intro
      : t(
          "通用现代 Web 界面（场景未指定，请给出干净、克制的默认设计）。",
          "A generic modern web interface (no scenario given — default to a clean, restrained design).",
        ),
    "",
    t("【业务实体】", "[Business entity]"),
    entity
      ? `${t("本页管理的业务实体：", "This page manages: ")}${entity}`
      : t(
          "（未指定业务实体 —— 请先问我这张页面管的是什么数据，再决定字段、筛选与行操作。）",
          "(No business entity given — ask me what this page manages before designing its fields, filters and row actions.)",
        ),
    t(
      "· 字段、筛选与行操作都以这个实体为准；我没有提到的字段不要自行编造。",
      "· Base fields, filters and row actions on this entity — never invent fields I didn't mention.",
    ),
    "",
    t("【需要准确落地的视觉词汇】", "[Visual vocabulary to land precisely]"),
  ];

  const pushTerm = (term: GlossaryTerm) =>
    lines.push(`- ${term.enName}（${term.cnName}）：${term.oneLiner}`);

  if (selected.length === 0) {
    lines.push(
      t(
        "（尚未勾选术语——去各卡片点「+ 加入配方」，或选一个预设场景自动带出推荐组合。）",
        "(Nothing picked yet — hit “Add to mix” on any card, or pick a scenario preset to pull its recommended terms.)",
      ),
    );
  } else {
    for (const term of primary) pushTerm(term);
    if (extra.length > 0) {
      lines.push(
        t(
          "（以下为场景外的补充词条：只在确实需要时使用，与场景冲突时一律舍弃）",
          "(Supplemental terms outside this scenario — use only when genuinely needed, and drop any that clash with it)",
        ),
      );
      for (const term of extra) pushTerm(term);
    }
  }

  lines.push(
    "",
    t("【全局要求】", "[Global requirements]"),
    t("1. 响应式：移动优先，sm / md / lg 断点平滑过渡；", "1. Responsive: mobile-first, smooth sm / md / lg breakpoints;"),
    t("2. 交互四态齐全：hover / active / focus-visible / disabled；", "2. All four interaction states: hover / active / focus-visible / disabled;"),
    t("3. 无障碍：语义化标签、键盘可达、文字对比度 ≥ 4.5:1 (WCAG AA)；", "3. Accessibility: semantic markup, keyboard reachable, text contrast ≥ 4.5:1 (WCAG AA);"),
    t("4. 配色遵守 60-30-10：60% 中性背景、30% 辅助层、10% 唯一强调色（只给主 CTA）；", "4. Follow the 60-30-10 rule: 60% neutral backdrop, 30% supporting layer, 10% single accent (primary CTA only);"),
    t("5. 动效克制：150~300ms，统一缓动，尊重 prefers-reduced-motion；", "5. Restrained motion: 150–300ms, consistent easing, honor prefers-reduced-motion;"),
    t("6. 不确定视觉细节时，先问我，不要自行发挥。", "6. When unsure about visual details, ask me first — don't improvise."),
    t(
      "7. 词汇与下面的 Don'ts 冲突时，以 Don'ts 与 60-30-10 为准；渐变 / 纹理 / 发光只服务于背景与装饰层，不得进入表格、表单、导航等数据区域。",
      "7. When a term conflicts with the Don'ts below, the Don'ts and 60-30-10 win; gradients / textures / glows belong to backdrops and decoration only — never inside tables, forms or navigation.",
    ),
    "",
    t("【反向约束（Don\u2019ts）—— AI 味防空清单】", "[Anti-patterns (Don\u2019ts) — an AI-slop checklist]"),
    t("1. 禁止纯黑 #000000 背景；深色主题用 #0B0F19 系深灰递进；", "1. No pure #000000 backgrounds; dark themes use the #0B0F19 gray ladder;"),
    t("2. 禁止无意义的紫蓝渐变与发光卡片滥用，渐变只用于氛围背景；", "2. No gratuitous purple-blue gradients or glowing cards; gradients only for atmosphere backdrops;"),
    t("3. 禁止给每个小数字配炫彩大图标或无意义的 emoji 装饰；", "3. No flashy oversized icons next to every small number, no decorative emoji spam;"),
    t(
      "4. 所有表格与宽内容外层必须包 overflow-x-auto；在 App Shell（外层 h-screen overflow-hidden、只有 <main> 滚动）里顶栏是静态顶栏，sticky top-0 只给表格表头 <thead>；",
      "4. Every table / wide block must sit in an overflow-x-auto wrapper; inside an App Shell (h-screen overflow-hidden, only <main> scrolls) the top bar is static — reserve sticky top-0 for the table's <thead>;",
    ),
    t("5. 强调色全页唯一，次按钮一律描边幽灵样式；", "5. One accent color site-wide; secondary buttons always outline/ghost;"),
    t("6. 禁止把行 hover 才能发现的操作藏进多层嵌套菜单。", "6. Don't bury hover-revealed row actions inside nested menus."),
    t(
      "7. 同一页面只保留一种详情查看模式（抽屉 / 主从分栏 / 整页跳转），不要两种并存。",
      "7. Keep one detail-viewing pattern per page (drawer / master-detail / full page) — never two at once.",
    ),
  );
  return lines.join("\n");
}

const chipClass = (active: boolean) =>
  `rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
    active
      ? "border-sky-500 bg-sky-500/10 text-sky-700"
      : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700"
  }`;

/** Prompt 配方购物车：右下角悬浮入口 + 右侧抽屉（勾选术语 → 合成 → 导出） */
export function PromptMixerDrawer({
  open,
  inlineOnMobile = false,
  onOpenChange,
  selectedIds,
  recipeId,
  onRecipeChange,
  entity,
  onEntityChange,
  onRemove,
  onClear,
  onAddMany,
}: Props) {
  const { locale, t } = useI18n();
  const toast = useToast();

  const localized = useMemo(() => localizeTerms(ALL_TERMS, locale), [locale]);
  const recipes = useMemo(() => RECIPES.map((r) => localizeRecipe(r, locale)), [locale]);

  const selected = useMemo(
    () =>
      selectedIds
        .map((id) => localized.find((term) => term.id === id))
        .filter((term): term is GlossaryTerm => Boolean(term)),
    [selectedIds, localized],
  );
  const recipe = recipes.find((r) => r.id === recipeId) ?? null;
  const prompt = useMemo(
    () => buildPrompt(selected, recipe, entity, t),
    [selected, recipe, entity, t],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /** 切换场景：先清掉上一个场景带进来的推荐词条，再带出新场景的，避免场景错位 */
  const applyRecipe = (next: PromptRecipe) => {
    for (const id of selectedIds) {
      if (RECIPE_TERM_IDS.has(id) && !next.suggestedTermIds.includes(id)) onRemove(id);
    }
    onRecipeChange(next.id);
    onAddMany(next.suggestedTermIds);
  };

  const shareMix = async () => {
    const url = buildMixerShareUrl({ ids: selectedIds, recipeId, entity });
    const ok = await copyTextToClipboard(url);
    toast(
      ok
        ? t("已复制配方分享链接", "Copied shareable mix link")
        : t("复制失败", "Copy failed"),
    );
  };

  const copyAs = async (kind: "plain" | "cursorrules") => {
    const text =
      kind === "cursorrules"
        ? `${t("# .cursorrules 片段（由 VibeAtlas 配方车生成）", "# .cursorrules snippet (generated by the VibeAtlas mixer)")}\n\n${prompt}`
        : prompt;
    const ok = await copyTextToClipboard(text);
    toast(
      ok
        ? kind === "cursorrules"
          ? t("已复制 .cursorrules 片段", "Copied the .cursorrules snippet")
          : t("已复制完整 Agent Prompt", "Copied the full agent prompt")
        : t("复制失败", "Copy failed"),
    );
  };

  return (
    <>
      {/* 悬浮触发按钮 */}
      <button
        onClick={() => onOpenChange(true)}
        className={`fixed bottom-5 right-5 z-40 items-center gap-2 rounded-full bg-slate-900 py-3 pl-4 pr-5 text-sm font-semibold text-white shadow-xl shadow-slate-900/25 transition hover:bg-slate-700 ${inlineOnMobile ? "hidden xl:flex" : "flex"}`}
      >
        <FlaskConical size={17} className="text-sky-400" />
        <span className="hidden sm:inline">{t("Prompt 配方车", "Prompt Mixer")}</span>
        <span
          className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] font-bold ${
            selectedIds.length ? "bg-sky-400 text-slate-900" : "bg-white/15 text-white/70"
          }`}
        >
          {selectedIds.length}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="mixer-mask"
              className="fixed inset-0 z-50 bg-slate-950/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => onOpenChange(false)}
            />
            <motion.aside
              key="mixer-panel"
              role="dialog"
              aria-label={t("Prompt 配方车", "Prompt Mixer")}
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
            >
              {/* 头部 */}
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div>
                  <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                    <FlaskConical size={16} className="text-sky-500" /> {t("Prompt 配方车", "Prompt Mixer")}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {t("勾选卡片上的「+ 加入配方」，合成结构化 Agent Prompt", "Tick “Add to mix” on cards, then compose a structured agent prompt")}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {(selectedIds.length > 0 || recipeId !== null) && (
                    <>
                      <button
                        onClick={() => void shareMix()}
                        title={t("复制分享链接", "Share mix")}
                        aria-label={t("复制分享链接", "Share mix")}
                        className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 text-slate-400 transition hover:border-sky-200 hover:text-sky-600"
                      >
                        <Share2 size={14} />
                      </button>
                      <button
                        onClick={onClear}
                        title={t("清空全部", "Clear all")}
                        aria-label={t("清空全部", "Clear all")}
                        className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 text-slate-400 transition hover:border-rose-200 hover:text-rose-500"
                      >
                        <Eraser size={14} />
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => onOpenChange(false)}
                    aria-label={t("关闭", "Close")}
                    className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 text-slate-400 transition hover:text-slate-700"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>

              {/* 内容 */}
              <div className="flex-1 overflow-y-auto px-5 py-4">
                {/* ⓪ 业务实体 */}
                <label htmlFor="mixer-entity" className="block text-xs font-bold text-slate-700">
                  {t("这张页面管什么数据？（业务实体）", "What does this page manage? (business entity)")}
                </label>
                <input
                  id="mixer-entity"
                  value={entity}
                  onChange={(e) => onEntityChange(e.target.value)}
                  maxLength={80}
                  placeholder={t("如：订单 / 用户 / API 密钥 / 服务器", "e.g. orders / users / API keys / servers")}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 transition placeholder:text-slate-400 focus:border-sky-400 focus:outline-none"
                />

                {/* ① 场景模板 */}
                <div className="mt-5 text-xs font-bold text-slate-700">{t("① 预设场景（可选）", "① Scenario preset (optional)")}</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <button onClick={() => onRecipeChange(null)} className={chipClass(recipeId === null)}>
                    {t("通用", "Generic")}
                  </button>
                  {recipes.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => applyRecipe(r)}
                      title={r.scenario}
                      className={chipClass(recipeId === r.id)}
                    >
                      {r.title}
                    </button>
                  ))}
                </div>

                {/* ② 已选术语 */}
                <div className="mt-5 text-xs font-bold text-slate-700">
                  {t(`② 已勾选术语（${selected.length}）`, `② Picked terms (${selected.length})`)}
                </div>
                <div className="mt-2 flex flex-col gap-1.5">
                  {selected.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-center text-xs leading-relaxed text-slate-400">
                      {t("还没有勾选术语 —— 去任意卡片点", "Nothing picked yet — hit ")}
                      <span className="font-semibold text-slate-600">{t("「+ 加入配方」", "“Add to mix”")}</span>
                      {t("，或选一个预设场景。", " on any card, or pick a preset.")}
                    </div>
                  ) : (
                    selected.map((term) => (
                      <div
                        key={term.id}
                        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2"
                      >
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                          <Check size={11} />
                        </span>
                        <div className="min-w-0 flex-1 truncate text-xs font-semibold text-slate-800">
                          {term.cnName}
                          {locale === "zh" && (
                            <span className="ml-1 font-mono text-[10px] font-normal text-slate-400">{term.enName}</span>
                          )}
                        </div>
                        <button
                          onClick={() => onRemove(term.id)}
                          aria-label={`${t("移除", "Remove")} ${term.cnName}`}
                          className="shrink-0 text-slate-300 transition hover:text-rose-500"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {/* ③ 合成结果 */}
                <div className="mt-5 text-xs font-bold text-slate-700">{t("③ 合成结果（实时）", "③ Composed prompt (live)")}</div>
                <pre className="mt-2 max-h-56 overflow-y-auto whitespace-pre-wrap rounded-2xl bg-slate-950 p-4 font-mono text-[11px] leading-relaxed text-slate-200">
                  {prompt}
                </pre>
              </div>

              {/* 底部动作 */}
              <div className="border-t border-slate-100 px-5 py-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => void copyAs("plain")}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-700"
                  >
                    <ClipboardCopy size={14} className="text-sky-400" /> {t("复制通用 Prompt", "Copy prompt")}
                  </button>
                  <button
                    onClick={() => void copyAs("cursorrules")}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-slate-400"
                  >
                    <FileCode2 size={14} className="text-violet-500" /> {t("复制 .cursorrules", "Copy .cursorrules")}
                  </button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
