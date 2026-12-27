import { useId, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Check, Image as ImageIcon, Layers3 } from "lucide-react";
import { useI18n } from "../../i18n";

// Consistent component-level tokens for the card demo family (not global layout overrides).
const CARD = {
  radius: "rounded-2xl",
  padding: "p-4",
  border: "border border-slate-200",
  surface: "bg-white",
  shadow: "shadow-[0_9px_24px_rgb(15_23_42/0.10)]",
  focus: "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600",
};
const card = `${CARD.radius} ${CARD.padding} ${CARD.border} ${CARD.surface}`;
const control = `rounded-lg px-2.5 py-2 text-[10px] font-semibold transition-colors ${CARD.focus}`;

export function CardSurfaceDemo() {
  const { t } = useI18n();
  const [variant, setVariant] = useState<"outlined" | "filled" | "elevated">("outlined");
  const variants = {
    outlined: "border border-slate-300 bg-white",
    filled: "border border-transparent bg-slate-200/60",
    elevated: `border border-white bg-white ${CARD.shadow}`,
  };
  const names = { outlined: t("描边", "Outlined"), filled: t("填充", "Filled"), elevated: t("悬浮", "Elevated") };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-5 py-9">
      <div className={`w-full max-w-[230px] ${CARD.radius} ${CARD.padding} ${variants[variant]}`}>
        <Layers3 size={18} className="text-sky-700" />
        <h4 className="mt-2 text-sm font-bold text-slate-900">{t("设计系统", "Design system")}</h4>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{t("相同结构，不同表面层级。", "Same content, different surface.")}</p>
      </div>
      <div className="flex gap-1 rounded-xl bg-slate-200/70 p-1">
        {(Object.keys(variants) as (keyof typeof variants)[]).map((v) => (
          <button key={v} type="button" aria-pressed={variant === v} onClick={() => setVariant(v)}
            className={`${control} ${variant === v ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:bg-white/60"}`}>{names[v]}</button>
        ))}
      </div>
    </div>
  );
}

export function CardAnatomyDemo() {
  const { t } = useI18n();
  const [show, setShow] = useState(true);
  const region = show ? "rounded-md outline-1 outline-dashed outline-sky-400 outline-offset-2" : "";
  return (
    <div className="flex h-full items-center justify-center gap-2 px-5 py-9">
      <div className={`flex w-full max-w-[236px] flex-col gap-3 ${card}`}>
        <div className={region}>
          {show && <div className="text-[9px] font-medium text-sky-700">Header</div>}
          <h4 className="text-sm font-bold text-slate-900">{t("项目概览", "Project overview")}</h4>
          <p className="text-[10px] text-slate-500">{t("今天更新", "Updated today")}</p>
        </div>
        <div className={region}>
          {show && <div className="text-[9px] font-medium text-sky-700">Body</div>}
          <div className="space-y-1.5"><div className="h-2 w-full rounded bg-slate-200"/><div className="h-2 w-2/3 rounded bg-slate-200"/></div>
        </div>
        <div className={`mt-auto border-t border-slate-100 pt-2 ${region}`}>
          {show && <div className="text-[9px] font-medium text-sky-700">Footer</div>}
          <button type="button" aria-pressed={show} onClick={() => setShow(!show)} className={`${control} bg-slate-900 text-white`}>{show ? t("隐藏标注", "Hide labels") : t("显示标注", "Show labels")}</button>
        </div>
      </div>
    </div>
  );
}

export function MetricCardDemo() {
  const { t } = useI18n();
  const [period, setPeriod] = useState<"week" | "month">("week");
  const week = period === "week";
  return (
    <div className="flex h-full items-center justify-center px-5 py-9">
      <div className={`w-full max-w-[250px] ${card}`}>
        <div className="flex items-center justify-between gap-1">
          <span className="text-[11px] font-medium text-slate-600">{t("活跃用户", "Active users")}</span>
          <div role="group" aria-label={t("指标时间范围", "Metric time range")}
            className="relative isolate flex h-11 shrink-0 items-center gap-0.5 px-[3px] before:pointer-events-none before:absolute before:inset-x-0 before:inset-y-[7px] before:-z-10 before:rounded-[10px] before:border before:border-slate-200 before:bg-slate-100 before:content-[''] sm:h-[30px] sm:before:inset-y-0">
            {(["week", "month"] as const).map((v) => (
              <button key={v} type="button" aria-pressed={period === v} onClick={() => setPeriod(v)}
                className={`relative isolate inline-flex h-11 min-w-11 items-center justify-center px-2 rounded-[7px] text-[10px] font-semibold before:pointer-events-none before:absolute before:inset-x-0 before:inset-y-[10px] before:-z-10 before:rounded-[7px] before:content-[''] motion-safe:before:transition-colors sm:h-[30px] sm:min-w-9 sm:before:inset-y-[3px] ${CARD.focus} ${period === v ? "before:bg-white before:shadow-sm text-slate-900" : "text-slate-600 hover:before:bg-white/60"}`}>{v === "week" ? "7d" : "30d"}</button>
            ))}
          </div>
        </div>
        <div className="mt-3 flex items-baseline gap-1">
          <span className="text-3xl font-bold tabular-nums tracking-tight text-slate-900">{week ? "2,418" : "9,280"}</span>
          <span className="text-[10px] text-slate-500">{t("人", "users")}</span>
        </div>
        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className={`flex items-center gap-1 text-xs font-semibold ${week ? "text-emerald-700" : "text-rose-700"}`}>{week ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>} {week ? "+8.2%" : "−3.1%"}</div>
            <p className="text-[10px] text-slate-500">{week ? t("较前 7 天", "vs previous 7d") : t("较前 30 天", "vs previous 30d")}</p>
          </div>
          <svg viewBox="0 0 80 32" className="h-8 w-20 shrink-0" aria-hidden="true">
            <polyline points={week ? "0,28 12,23 24,25 37,15 49,20 62,9 80,3" : "0,4 12,12 24,8 37,19 49,15 62,25 80,29"} fill="none" stroke={week ? "#047857" : "#be123c"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

export function SelectableCardDemo() {
  const { t } = useI18n();
  const name = useId();
  const [selected, setSelected] = useState("team");
  const plans = [
    { id: "solo", title: t("个人", "Personal"), desc: t("自己的工作区", "Your own workspace") },
    { id: "team", title: t("团队", "Team"), desc: t("多人协作与共享", "Shared collaboration") },
  ];
  return (
    <div className="flex h-full items-center justify-center px-5 py-9">
      <fieldset className="w-full max-w-[240px]">
        <legend className="mb-2 text-xs font-semibold text-slate-800">{t("选择工作区", "Choose a workspace")}</legend>
        <div className="space-y-2">
          {plans.map((plan) => (
            <label key={plan.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-colors focus-within:outline-2 focus-within:outline-sky-700 ${selected === plan.id ? "border-sky-600 bg-sky-50" : "border-slate-200 bg-white hover:border-slate-400"}`}>
              <input type="radio" name={name} value={plan.id} checked={selected === plan.id} onChange={() => setSelected(plan.id)} className="h-4 w-4 shrink-0 accent-sky-700"/>
              <span className="min-w-0 flex-1"><span className="block text-xs font-semibold text-slate-900">{plan.title}</span><span className="block text-[10px] text-slate-600">{plan.desc}</span></span>
              {selected === plan.id && <Check size={14} aria-hidden="true" className="shrink-0 text-sky-700"/>}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

export function MediaCardDemo() {
  const { t } = useI18n();
  const [wide, setWide] = useState(true);
  return (
    <div className="flex h-full items-center justify-center gap-2 px-5 py-3">
      <div className={`w-full max-w-[184px] overflow-hidden ${CARD.radius} ${CARD.border} ${CARD.surface}`}>
        <div className={`relative overflow-hidden bg-sky-100 ${wide ? "aspect-video" : "aspect-[4/3]"}`}>
          <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <rect width="300" height="170" fill="#dbeafe"/><circle cx="226" cy="46" r="26" fill="#fbbf24"/>
            <path d="M0 170 0 131 108 36 216 170Z" fill="#496f8a"/><path d="m82 59 26-23 26 23-25-8Z" fill="#fff"/>
            <path d="M115 170 217 76 300 144V170Z" fill="#8db9a8"/><path d="M0 155Q115 115 300 151V170H0Z" fill="#0e7490"/>
          </svg>
        </div>
        <div className="p-3">
          <span className="flex items-center gap-1 text-[9px] font-medium text-sky-700"><ImageIcon size={11}/>{t("设计精选", "Design journal")}</span>
          <h4 className="mt-1 text-xs font-bold text-slate-900">{t("山间漫步", "A walk in the mountains")}</h4>
          <div className="mt-2 flex items-center justify-between gap-1">
            <span className="text-[10px] text-slate-500">{t("封面比例", "Cover ratio")}</span>
            <button type="button" onClick={() => setWide(!wide)} aria-label={t("切换封面比例", "Switch cover aspect ratio")} className={`${control} !py-1 bg-slate-100 text-slate-700`}>{wide ? "16:9" : "4:3"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
