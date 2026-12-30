import { useState } from "react";
import { ArrowUpRight, ClipboardCopy, FileText, FlaskConical, LayoutGrid, PanelsTopLeft, ShoppingBag, ChartNoAxesColumn } from "lucide-react";
import { RECIPES } from "../../data/recipes";
import { TERM_MAP } from "../../data/all-terms";
import { useI18n } from "../../i18n";
import { localizeRecipe, localizeTerm } from "../../utils/localize";
import { copyTextToClipboard } from "../../utils/clipboard";
import { useToast } from "../layout/ToastNotification";
import { buildPrompt } from "../prompt-mixer/PromptMixerDrawer";
import { ShopCatalog } from "./ShopCatalog";
import { SalesDashboard } from "./SalesDashboard";
import { DocumentWorkspace } from "./DocumentWorkspace";
import { ProjectBoard } from "./ProjectBoard";

const SCENES = [
  {id: "shop-catalog", icon: ShoppingBag, Demo: ShopCatalog, entity: ["虚构家居用品", "Fictional home goods"]},
  {id: "sales-overview", icon: ChartNoAxesColumn, Demo: SalesDashboard, entity: ["虚构零售销售记录", "Fictional retail sales records"]},
  {id: "document-workspace", icon: FileText, Demo: DocumentWorkspace, entity: ["虚构活动策划文档", "Fictional event planning documents"]},
  {id: "project-board", icon: LayoutGrid, Demo: ProjectBoard, entity: ["虚构社区市集筹备事项", "Fictional community market preparations"]},
] as const;

export default function SceneLibrary({onOpenTerm, onOpenMixer}: {onOpenTerm: (id: string) => void; onOpenMixer: () => void}) {
  const {locale, t} = useI18n();
  const toast = useToast();
  const [index, setIndex] = useState(() => {
    const id = new URLSearchParams(window.location.search).get("scene");
    return Math.max(0, SCENES.findIndex(s => s.id === id));
  });
  const scene = SCENES[index];
  const recipe = localizeRecipe(RECIPES.find(r => r.id === scene.id)!, locale);
  const terms = recipe.suggestedTermIds.map(id => localizeTerm(TERM_MAP.get(id)!, locale));
  const select = (i: number) => {
    setIndex(i);
    const url = new URL(window.location.href);
    url.searchParams.set("scene", SCENES[i].id);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  };
  const copy = async () => {
    const prompt = buildPrompt(terms, recipe, t(scene.entity[0], scene.entity[1]), t);
    const ok = await copyTextToClipboard(prompt);
    toast(ok ? t("已复制场景 Prompt", "Scene prompt copied") : t("复制失败，请重试", "Copy failed, try again"), ok ? "success" : "info");
  };
  return <section className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6" data-scene-library>
    <div className="flex items-start gap-3 pb-6">
      <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-slate-900 text-sky-400"><PanelsTopLeft size={21}/></div>
      <div><h1 className="text-2xl font-bold tracking-tight text-slate-900">{t("场景设计库", "Scene library")}</h1>
      <p className="mt-1 text-sm leading-relaxed text-slate-500">{t("从完整交互中认识组件，复制可复用的设计方案。", "Explore complete interactions, discover their components and reuse a design prompt.")}</p></div>
    </div>
    <nav aria-label={t("场景选择", "Choose a scene")} className="grid grid-cols-2 gap-2 pb-5 lg:flex lg:flex-wrap">
      {SCENES.map((item, i) => {
        const r = localizeRecipe(RECIPES.find(r => r.id === item.id)!, locale);
        const Icon = item.icon;
        return <button type="button" key={item.id} aria-pressed={i === index} data-scene-tab={item.id} onClick={() => select(i)}
          className={`flex min-h-11 min-w-0 items-center gap-2 rounded-lg border px-3.5 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 sm:gap-3 ${i === index ? "border-sky-300 bg-sky-50 text-sky-900" : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}>
          <Icon size={19} className={`shrink-0 ${i === index ? "text-sky-700" : "text-slate-500"}`}/>
          <span className="min-w-0 text-sm font-semibold leading-snug">{r.title}</span>
        </button>;
      })}
    </nav>
    <div className="mb-3 flex items-center gap-2 xl:hidden">
      <button type="button" onClick={copy} className="flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"><ClipboardCopy size={15}/>{t("复制场景 Prompt", "Copy scene prompt")}</button>
      <button type="button" onClick={onOpenMixer} className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-sky-600"><FlaskConical size={15}/>{t("配方车", "Mixer")}</button>
    </div>
    <div className="grid min-w-0 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_252px]">
      <div className="min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 sm:px-5">
          <p className="min-w-0 text-xs font-medium text-slate-500">{recipe.scenario}</p>
          <span className="shrink-0 rounded-full bg-slate-100 px-2 py-1 text-[11px] text-slate-600">{t("模拟数据", "Sample data")}</span>
        </div>
        <div className="@container min-w-0" data-scene-preview={scene.id}><scene.Demo key={scene.id}/></div>
      </div>
      <aside className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <button type="button" onClick={copy} className="hidden min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 xl:flex px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"><ClipboardCopy size={16}/>{t("复制场景 Prompt", "Copy scene prompt")}</button>
        <h2 className="text-sm font-semibold text-slate-900 xl:mt-6">{t("组成组件", "Patterns used")} <span className="ml-1 font-normal tabular-nums text-slate-500">{terms.length}</span></h2>
        <div className="mt-2 divide-y divide-slate-100">
          {terms.map(term => <button type="button" onClick={() => onOpenTerm(term.id)} key={term.id}
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-md px-1 py-2 text-left hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-sky-600">
            <span className="min-w-0"><span className="block text-sm font-medium text-slate-800">{term.cnName}</span>{term.cnName !== term.enName && <span className="block text-xs text-slate-500">{term.enName}</span>}</span>
            <ArrowUpRight size={14} className="shrink-0 text-slate-400"/>
          </button>)}
        </div>
      </aside>
    </div>
  </section>;
}
