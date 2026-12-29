import { ArrowDown, FlaskConical, MousePointerClick, Search, Sparkles } from "lucide-react";
import { ALL_TERMS } from "../../data/all-terms";
import type { ViewId } from "../../types/glossary";
import { useI18n } from "../../i18n";
import { AnnotationBadge } from "../glossary/AnnotationBadge";

/** 编辑杂志风首屏：标题 + 使用三步 + 一张「带标注的玻璃拟态卡」活样本 */
export function HeroBanner({ onView, onQuery }: { onView: (v: ViewId) => void; onQuery: (query: string) => void }) {
  const { locale, t } = useI18n();
  return (
    <section className="overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-white via-white to-[#f8f9fb]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-16">
        <div>
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
            <Sparkles size={13} className="text-sky-500" />
            Vibe Coding · Frontend Visual Glossary
          </p>
          <h1
            className={`mt-4 font-black leading-[1.18] tracking-tight text-balance text-slate-900 ${
              locale === "en" ? "text-3xl sm:text-4xl lg:text-[2.6rem]" : "text-4xl sm:text-5xl"
            }`}
          >
            {t("你能想象出界面，", "You can picture the UI —")}
            <br />
            {t("却叫不出", "but can't name ")}
            <span className="relative mx-1 inline-block">
              <span className="relative z-10">{t("那个效果", "that effect")}</span>
              <span className="absolute inset-x-0 bottom-1 z-0 h-3 -rotate-1 rounded-sm bg-sky-200/80" />
            </span>
            {t("的名字？", "?")}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-500">
            {t(
              "这是写给非前端开发者的视觉术语图鉴：",
              "A visual glossary for non-frontend developers: ",
            )}
            <span className="font-medium text-slate-700">
              {t(`${ALL_TERMS.length} 个高频术语`, `${ALL_TERMS.length} high-frequency terms`)}
            </span>
            {t(
              "、活体可交互 Demo、大白话反查，以及一键复制的 Agent Prompt——让 AI 一次听懂你的审美。",
              ", live interactive demos, plain-word lookup, and one-click agent prompts — so AI gets your taste right the first time.",
            )}
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              onClick={() => onView("basics")}
              className="flex items-center gap-1.5 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700"
            >
              <MousePointerClick size={15} className="text-sky-400" />
              {t("从模块 01 开始逛", "Start from module 01")}
            </button>
            <button
              onClick={() => onView("versus")}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
            >
              <FlaskConical size={15} className="text-violet-500" />
              {t("易混概念对照实验室", "Confusion Lab")}
            </button>
          </div>
          <div className="mt-6">
            <p className="text-xs font-semibold text-slate-500">{t("不知道术语？直接描述你想要的效果", "Don't know the term? Describe the effect")}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[t("选中文字后弹出工具栏", "Show a toolbar when I select text"), t("滚动时顶部菜单固定", "Keep the top menu fixed while scrolling"), t("灰色占位上有光扫过", "A highlight sweeps over gray placeholders")].map(example => (
                <button key={example} type="button" onClick={() => { onQuery(example); window.scrollTo({top: 0}); }}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 text-xs text-slate-600 hover:border-sky-400 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-sky-600 sm:min-h-8">
                  <Search size={12} aria-hidden="true" />{example}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <Search size={13} /> {t("① 大白话搜词", "① Search in plain words")}
            </span>
            <span className="flex items-center gap-1.5">
              <MousePointerClick size={13} /> {t("② 点卡片看拆解", "② Open a card to dissect")}
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles size={13} /> {t("③ 一键复制 Prompt", "③ Copy the prompt")}
            </span>
          </div>
        </div>

        {/* 右侧示意卡：glassmorphism 实况样本 */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="fx-aurora relative h-72 overflow-hidden rounded-3xl border border-slate-200/70 shadow-xl">
            <div className="fx-aurora-sweep" />
            <div className="fx-glass absolute left-1/2 top-1/2 w-64 -translate-x-1/2 -translate-y-1/2 rounded-2xl p-4">
              <div className="text-[10px] font-medium uppercase tracking-wider text-white/60">Now Playing</div>
              <div className="mt-1 text-lg font-bold text-white">Neon Nights</div>
              <div className="mt-3 h-1 w-full rounded-full bg-white/20">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-sky-300 to-fuchsia-300" />
              </div>
              <div className="mt-1.5 flex justify-between text-[10px] text-white/60">
                <span>02:41</span>
                <span>04:10</span>
              </div>
            </div>
            <AnnotationBadge
              point={{ label: t("玻璃拟态实况样本", "Live glassmorphism sample"), positionClass: "left-3 top-3" }}
            />
            <AnnotationBadge point={{ label: "backdrop-filter: blur(14px)", positionClass: "bottom-3 right-3" }} />
          </div>
          <p className="mt-3 text-center text-[11px] text-slate-400">
            {t(
              "↑ 每张卡片都长这样：能摸的画布 + 蓝色呼吸标注 + 可复制 Prompt",
              "↑ Every card looks like this: a touchable canvas + breathing annotations + copyable prompts",
            )}
          </p>
        </div>
      </div>
      <div className="flex justify-center pb-6 text-slate-300">
        <ArrowDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
}
