import { Check, FlaskConical, LayoutGrid, Languages, Map, Search, Tag, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ALL_TERMS } from "../../data/all-terms";
import type { ModuleMeta, ViewId } from "../../types/glossary";
import { LOCALES, prefetchDicts } from "../../i18n/dictionaries";
import { GITHUB_REPO_URL } from "../../config";
import { useI18n } from "../../i18n";
import { ModuleIcon } from "./ModuleIcon";

interface Props {
  modules: ModuleMeta[];
  view: ViewId;
  onView: (v: ViewId) => void;
  query: string;
  onQuery: (q: string) => void;
  annotations: boolean;
  onAnnotations: () => void;
  resultCount: number | null;
}

const COUNTS: Record<string, number> = Object.fromEntries(
  Object.entries(
    ALL_TERMS.reduce<Record<string, number>>((acc, term) => {
      acc[term.moduleId] = (acc[term.moduleId] ?? 0) + 1;
      return acc;
    }, {}),
  ),
);

/** 顶部粘性导航栏：Logo + 大白话搜索 + 语言菜单 + 全局标注开关 + 视图导航 */
export function TopNavbar({ modules, view, onView, query, onQuery, annotations, onAnnotations, resultCount }: Props) {
  const { locale, setLocale, t } = useI18n();
  const [localeOpen, setLocaleOpen] = useState(false);
  const localeBox = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // 键盘捷径：「/」聚焦搜索；搜索框内 Esc 清空（弹窗打开时不拦截）
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      const typing = el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable;
      if (e.key === "/" && !typing && !document.querySelector('[role="dialog"]')) {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key === "Escape" && el === searchRef.current && searchRef.current.value !== "") {
        e.stopPropagation();
        onQuery("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onQuery]);

  // 点击外部关闭语言菜单
  useEffect(() => {
    if (!localeOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!localeBox.current?.contains(e.target as Node)) setLocaleOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [localeOpen]);

  const items: { id: ViewId; label: string }[] = [
    { id: "all", label: t("全部", "All") },
    ...modules.map((m) => ({ id: m.id as ViewId, label: `${m.no} ${m.short}` })),
    { id: "versus", label: t("对照实验室", "Confusion Lab") },
  ];

  const currentLocale = LOCALES.find((m) => m.code === locale) ?? LOCALES[0];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-[#f8f9fb]/85 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-4 py-3 sm:px-6">
        {/* 第一行：Logo / 搜索 / 语言菜单 / 标注开关 / GitHub */}
        <div className="flex items-center gap-3">
          <button onClick={() => onView("all")} className="flex shrink-0 items-center gap-2.5" aria-label="回到全部">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-900 text-sky-400 shadow-sm">
              <Map size={18} />
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-sm font-bold tracking-tight text-slate-900">VibeAtlas</span>
              <span className="block text-[10px] leading-none text-slate-400">
                {t("前端视觉术语图鉴", "Visual glossary for vibe coders")}
              </span>
            </span>
          </button>

          <div className="relative min-w-0 flex-1">
            <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder={t(
                "大白话反查：『毛玻璃』『小红点』『灰色占位』『侧边抽屉』…",
                "Plain words: 'frosted glass' 'red dot' 'gray placeholder'…",
              )}
              className="w-full rounded-full border border-slate-200 bg-white py-2 pl-9 pr-20 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
            />
            {query === "" && (
              <kbd className="pointer-events-none absolute right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 place-items-center rounded border border-slate-200 bg-slate-50 font-mono text-[10px] text-slate-400 sm:grid">
                /
              </kbd>
            )}
            {query !== "" && (
              <button
                onClick={() => onQuery("")}
                className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-500 hover:bg-slate-200"
              >
                <X size={10} />
                {t(`${resultCount ?? 0} 命中`, `${resultCount ?? 0} hits`)}
              </button>
            )}
          </div>

          {/* 语言菜单（7 个语言区域） */}
          <div className="relative shrink-0" ref={localeBox}>
            <button
              data-testid="locale-toggle"
              onClick={() => {
                // 菜单一开就预热四份字典，这样点某个语言时基本已就绪，遮罩不会多等
                if (!localeOpen) prefetchDicts();
                setLocaleOpen((o) => !o);
              }}
              aria-haspopup="menu"
              aria-expanded={localeOpen}
              aria-label={t("切换语言", "Switch language")}
              className={`flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors ${
                localeOpen
                  ? "border-sky-500 bg-sky-500/10 text-sky-700"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              <Languages size={13} />
              <span className="inline-block w-8 text-center">{currentLocale.short}</span>
            </button>
            {localeOpen && (
              <div
                role="menu"
                aria-label={t("语言", "Language")}
                className="absolute right-0 top-full z-30 mt-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl"
              >
                {LOCALES.map((m) => (
                  <button
                    key={m.code}
                    role="menuitem"
                    onClick={() => {
                      setLocale(m.code);
                      setLocaleOpen(false);
                    }}
                    className={`flex w-full items-center gap-2 px-3 py-2 text-left text-xs transition-colors ${
                      locale === m.code
                        ? "bg-sky-50 font-semibold text-slate-900"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span className="flex-1">{m.label}</span>
                    {locale === m.code && <Check size={12} className="text-sky-500" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            role="switch"
            aria-checked={annotations}
            onClick={onAnnotations}
            title={t("开关全站设计标注（关闭后悬停卡片仍可查看）", "Toggle design annotations (hover a card to peek when off)")}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              annotations
                ? "border-sky-600 bg-sky-600 text-white shadow-sm"
                : "border-slate-200 bg-white text-slate-500 hover:border-slate-300"
            }`}
          >
            <Tag size={13} />
            <span className={`relative h-3.5 w-6 rounded-full transition-colors ${annotations ? "bg-white/35" : "bg-slate-300"}`}>
              <span
                className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-white shadow transition-all ${annotations ? "left-3" : "left-0.5"}`}
              />
            </span>
            <span className="hidden md:inline-block w-10 text-center">{t("标注", "Marks")}</span>
          </button>

          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300 hover:text-slate-900"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden>
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
          </a>
        </div>

        {/* 第二行：模块导航（横向滚动，右缘渐隐提示溢出） */}
        <nav
          className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5"
          aria-label={t("模块导航", "Module navigation")}
          style={{
            maskImage: "linear-gradient(to right, black calc(100% - 32px), transparent)",
            WebkitMaskImage: "linear-gradient(to right, black calc(100% - 32px), transparent)",
          }}
        >
          {items.map((item) => {
            const active = view === item.id;
            const count = item.id in COUNTS ? COUNTS[item.id] : undefined;
            const meta = modules.find((m) => m.id === item.id);
            return (
              <button
                key={item.id}
                onClick={() => onView(item.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-slate-900 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-800"
                }`}
              >
                {item.id === "all" && <LayoutGrid size={12} className={active ? "text-sky-400" : "text-slate-400"} />}
                {item.id === "versus" && (
                  <FlaskConical size={12} className={active ? "text-sky-400" : "text-slate-400"} />
                )}
                {meta && (
                  <ModuleIcon name={meta.icon} size={12} className={active ? "text-sky-400" : "text-slate-400"} />
                )}
                {item.label}
                {count !== undefined && (
                  <span
                    className={`rounded-full px-1.5 text-[10px] ${active ? "bg-white/15 text-white/80" : "bg-slate-100 text-slate-400"}`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
