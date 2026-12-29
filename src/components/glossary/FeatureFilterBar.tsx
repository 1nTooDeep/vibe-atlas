import { ArrowUpRight, SlidersHorizontal, X } from "lucide-react";
import { FEATURES } from "../../data/features";
import type { FeatureId } from "../../types/glossary";
import { useI18n } from "../../i18n";

interface Props {
  selected: FeatureId | null;
  counts: Partial<Record<FeatureId, number>>;
  onSelect: (feature: FeatureId | null) => void;
  onMotion: () => void;
}

/** Visible cross-module filter, independent of each card's descriptive tag. */
export function FeatureFilterBar({ selected, counts, onSelect, onMotion }: Props) {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl border border-slate-200 bg-white px-3 py-2.5 sm:px-4" role="group" aria-label={t("特性筛选", "Feature filters")}>
        <span className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-slate-600"><SlidersHorizontal size={14} aria-hidden="true" />{t("按特性筛选", "Filter by feature")}</span>
        {(Object.keys(FEATURES) as FeatureId[]).filter(id => counts[id] || selected === id).map(id => {
          const feature = FEATURES[id];
          const active = selected === id;
          return (
            <button key={id} type="button" aria-pressed={active}
              onClick={() => onSelect(active ? null : id)}
              className={`relative isolate inline-flex h-11 items-center gap-1.5 px-3 text-xs font-semibold rounded-full before:absolute before:pointer-events-none before:inset-x-0 before:inset-y-2 before:-z-10 before:rounded-full before:border before:content-[''] focus-visible:outline-2 focus-visible:outline-sky-600 sm:h-7 sm:before:inset-y-0 ${active ? "before:border-sky-600 before:bg-sky-600 text-white" : "before:border-sky-200 before:bg-sky-50 text-sky-800 hover:before:border-sky-300"}`}>
              {t(feature.zh, feature.en)} <span className="tabular-nums opacity-80">{counts[id]}</span>{active && <X size={13} aria-hidden="true" />}
            </button>
          );
        })}
        <a href="?module=motion" onClick={event => {if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {event.preventDefault(); onMotion();}}}
          className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-slate-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-sky-600 sm:ml-auto">
          {t("06 动效与反馈 · 动画原则", "06 Motion & Feedback · principles")} <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
