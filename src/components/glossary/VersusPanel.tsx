import { AlertTriangle, Check, Copy, FlaskConical, Search, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useI18n } from "../../i18n";
import { copyTextToClipboard } from "../../utils/clipboard";
import { useToast } from "../layout/ToastNotification";

/* ================= 各对照组的活体小舞台 ================= */

function ModalStage() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <div className="relative h-44 border-b border-slate-100 bg-slate-100">
      <div className="grid h-full place-items-center">
        <button
          onClick={() => setOpen(true)}
          className="rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-slate-700"
        >
          {t("打开 Modal", "Open modal")}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            key="vs-modal-mask"
            className="absolute inset-0 z-10 grid place-items-center bg-slate-950/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              className="w-48 rounded-xl bg-white p-3 text-center shadow-xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            >
              <div className="text-xs font-bold text-slate-900">{t("世界暂停了", "The world pauses")}</div>
              <div className="mt-1 text-[10px] leading-relaxed text-slate-500">
                {t("必须先处理这个对话框，背景无法操作。", "Handle this dialog first — the background is inert.")}
              </div>
              <button
                onClick={() => setOpen(false)}
                className="mt-2 w-full rounded-lg bg-slate-900 py-1.5 text-[10px] font-semibold text-white"
              >
                {t("好的", "Got it")}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DrawerStage() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <div className="relative h-44 overflow-hidden border-b border-slate-100 bg-slate-100">
      <div className="grid h-full place-items-center">
        <button
          onClick={() => setOpen(true)}
          className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:border-slate-400"
        >
          {t("打开 Drawer →", "Open drawer →")}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-slate-950/35"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute inset-y-0 right-0 flex w-44 flex-col gap-2 bg-white p-3 shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">{t("详情面板", "Details panel")}</span>
                <button onClick={() => setOpen(false)} aria-label={t("关闭抽屉", "Close drawer")} className="text-slate-400 hover:text-slate-700">
                  <X size={14} />
                </button>
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-lg bg-slate-50 px-2.5 py-2">
                  <div className="h-1.5 w-3/4 rounded bg-slate-200" />
                  <div className="mt-1 h-1.5 w-1/2 rounded bg-slate-200/80" />
                </div>
              ))}
              <div className="mt-auto rounded-lg bg-slate-900 py-1.5 text-center text-[10px] font-semibold text-white">
                {t("主页面还在，只是被推到一边", "The page is still there — just nudged aside")}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function PopoverStage() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <div className="relative h-44 border-b border-slate-100 bg-white">
      {open && <div className="absolute inset-0" onClick={() => setOpen(false)} />}
      <div className="relative flex h-full items-start justify-center pt-10">
        <div className="relative">
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-slate-700"
          >
            {t("筛选 ⌄", "Filter ⌄")}
          </button>
          <AnimatePresence>
            {open && (
              <motion.div
                key="vs-popover"
                initial={{ opacity: 0, y: -4, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.96 }}
                transition={{ duration: 0.14 }}
                className="absolute left-1/2 top-full z-10 mt-2 w-44 -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-l border-t border-slate-200 bg-white" />
                {[t("状态: 运行中", "Status: running"), t("环境: 生产", "Env: production")].map((f) => (
                  <div key={f} className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] text-slate-600 hover:bg-slate-50">
                    <Check size={11} className="text-sky-500" /> {f}
                  </div>
                ))}
                <div className="mt-1 border-t border-slate-100 pt-1.5 text-center text-[9px] text-slate-400">
                  {t("点外部空白处即关闭", "Click outside to dismiss")}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function ToastStage() {
  const { t } = useI18n();
  const [items, setItems] = useState<{ id: number; text: string }[]>([]);
  const push = () => {
    const id = Date.now() + Math.random();
    setItems((prev) => [...prev, { id, text: t("已复制到剪贴板", "Copied to clipboard") }]);
    window.setTimeout(() => setItems((prev) => prev.filter((x) => x.id !== id)), 2000);
  };
  return (
    <div className="relative h-44 border-b border-slate-100 bg-slate-100">
      <div className="grid h-full place-items-center">
        <button
          onClick={push}
          className="rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-emerald-500"
        >
          {t("触发 Toast", "Fire a toast")}
        </button>
      </div>
      <div className="absolute bottom-2.5 right-2.5 z-10 flex flex-col items-end gap-1.5">
        <AnimatePresence>
          {items.map((x) => (
            <motion.div
              key={x.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6 }}
              className="flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1.5 text-[11px] text-white shadow-lg"
            >
              <Check size={11} className="text-emerald-400" /> {x.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div className="absolute bottom-2.5 left-2.5 text-[9px] text-slate-400">{t("2 秒后自动消失", "Gone in 2 seconds")}</div>
    </div>
  );
}

function BannerStage() {
  const { t } = useI18n();
  const [show, setShow] = useState(true);
  return (
    <div className="relative h-44 border-b border-slate-100 bg-white p-3">
      <div className="rounded-xl border border-slate-200 p-3">
        <div className="h-2 w-24 rounded bg-slate-200" />
        <div className="mt-2 h-2 w-full rounded bg-slate-100" />
        <div className="mt-1.5 h-2 w-2/3 rounded bg-slate-100" />
      </div>
      <AnimatePresence>
        {show && (
          <motion.div
            key="vs-banner"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-3 top-3 flex items-center gap-2 rounded-xl border border-amber-300/70 bg-amber-50 px-3 py-2"
          >
            <AlertTriangle size={13} className="shrink-0 text-amber-500" />
            <span className="text-[11px] font-medium text-amber-800">{t("问题不解决，横幅不消失", "The banner stays until it's resolved")}</span>
            <button
              onClick={() => setShow(false)}
              aria-label={t("关闭横幅", "Close banner")}
              className="ml-auto shrink-0 text-amber-400 hover:text-amber-600"
            >
              <X size={13} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {!show && (
        <button
          onClick={() => setShow(true)}
          className="absolute bottom-2.5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-slate-900 px-3 py-1 text-[10px] text-white"
        >
          {t("重新显示横幅", "Show the banner again")}
        </button>
      )}
    </div>
  );
}

function SkeletonStage() {
  const { t } = useI18n();
  return (
    <div className="relative h-44 border-b border-slate-100 bg-white p-3">
      <div className="flex h-[80%] flex-col gap-2 rounded-xl border border-slate-200 p-3">
        <div className="flex items-center gap-2">
          <div className="fx-shimmer h-7 w-7 shrink-0 rounded-full" />
          <div className="flex-1">
            <div className="fx-shimmer h-2 w-1/2 rounded" />
            <div className="fx-shimmer mt-1 h-2 w-1/3 rounded" />
          </div>
        </div>
        <div className="fx-shimmer h-2 w-full rounded" />
        <div className="fx-shimmer mt-auto h-8 w-full rounded-lg" />
      </div>
      <p className="mt-1.5 text-center text-[9px] text-slate-400">{t("轮廓先行：内容结构可预期时用", "Outline first: predictable structure")}</p>
    </div>
  );
}

function SpinnerStage() {
  const { t } = useI18n();
  return (
    <div className="relative h-44 border-b border-slate-100 bg-white p-3">
      <div className="flex h-[80%] flex-col items-center justify-center gap-2.5">
        <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-slate-200 border-t-sky-500" />
        <span className="text-[10px] text-slate-400">{t("加载中…","Loading…")}</span>
      </div>
      <p className="mt-1.5 text-center text-[9px] text-slate-400">{t("结构未知，只能干等", "Structure unknown — just wait")}</p>
    </div>
  );
}

function StickyStage() {
  const { t } = useI18n();
  return (
    <div className="relative h-44 border-b border-slate-100 bg-white">
      <div className="h-full overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-center gap-1.5 border-b border-slate-200 bg-sky-50/90 px-3 py-1.5 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
          <span className="text-[10px] font-semibold text-sky-700">{t("sticky 导航 · 往下滚", "sticky nav · scroll down")}</span>
        </div>
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="border-b border-slate-100 px-3 py-2 text-[10px] text-slate-400">
            {t("内容行", "Row")} {i + 1} · {t("先随文档滚动，到顶才吸附", "scrolls with the doc, pins at the top")}
          </div>
        ))}
      </div>
    </div>
  );
}

function FixedStage() {
  const { t } = useI18n();
  return (
    <div className="relative h-44 border-b border-slate-100 bg-white">
      <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-1.5 border-b border-slate-200 bg-rose-50/95 px-3 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
        <span className="text-[10px] font-semibold text-rose-700">{t("fixed 顶栏 · 从一开始就钉死", "fixed bar · nailed from the start")}</span>
      </div>
      <div className="h-full overflow-y-auto pt-9">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="border-b border-slate-100 px-3 py-2 text-[10px] text-slate-400">
            {t("内容行", "Row")} {i + 1} · {t("从不参与滚动，永远盖在内容上", "never scrolls — always covers the content")}
          </div>
        ))}
      </div>
    </div>
  );
}

function PaginationStage() {
  const { t } = useI18n();
  const [page, setPage] = useState(2);
  return (
    <div className="relative h-44 border-b border-slate-100 bg-white p-3">
      <div className="rounded-lg border border-slate-200">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="flex items-center gap-2 border-b border-slate-100 px-2.5 py-1.5 last:border-0">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <div className="h-1.5 flex-1 rounded bg-slate-100" />
            <span className="font-mono text-[8px] tabular-nums text-slate-300">
              #{(page - 1) * 3 + i + 1}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-center gap-1">
        {[1, 2, 3, 4].map((p) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            className={`h-6 w-6 rounded-md text-[10px] font-semibold tabular-nums transition-colors ${
              p === page ? "bg-slate-900 text-white" : "text-slate-500 hover:bg-slate-100"
            }`}
          >
            {p}
          </button>
        ))}
        <span className="ml-1 text-[9px] text-slate-400">{t("精准跳页", "jump to page")}</span>
      </div>
    </div>
  );
}

function InfiniteScrollStage() {
  const { t } = useI18n();
  const [count, setCount] = useState(4);
  const [loading, setLoading] = useState(false);

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (loading || el.scrollTop + el.clientHeight < el.scrollHeight - 8) return;
    setLoading(true);
    window.setTimeout(() => {
      setCount((c) => c + 3);
      setLoading(false);
    }, 700);
  };

  return (
    <div className="relative h-44 border-b border-slate-100 bg-white p-3">
      <div onScroll={onScroll} className="h-full overflow-y-auto rounded-lg border border-slate-200">
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="flex items-center gap-2 border-b border-slate-100 px-2.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <div className="h-1.5 flex-1 rounded bg-slate-100" />
            <span className="font-mono text-[8px] tabular-nums text-slate-300">#{i + 1}</span>
          </div>
        ))}
        <div className="grid place-items-center py-2 text-[9px] text-slate-400">
          {loading ? (
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 animate-spin rounded-full border-2 border-slate-200 border-t-sky-500" />
              {t("加载更多…", "Loading more…")}
            </span>
          ) : (
            t("↓ 滚到底自动加载", "↓ Scroll to the bottom to load more")
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= 对照组配置 ================= */

interface Option {
  id: string;
  name: string;
  subtitle: string;
  keyword: string;
  stage: ReactNode;
}

interface Group {
  id: string;
  title: string;
  subtitle: string;
  options: Option[];
}

/** 易混概念对照实验室：同台点击对比 + 可抄进 Prompt 的关键词 */
/* ====== 新增 3 组的舞台组件（Tabs·Segmented / Switch·Checkbox·Radio / Dropdown·Combobox） ====== */

export function PageTabsStage() {
  const { t } = useI18n();
  const [tab, setTab] = useState(0);
  return (
    <div className="relative h-44 border-b border-slate-100 bg-white p-3">
      <div className="flex gap-4 border-b border-slate-200">
        {[t("概览", "Overview"), t("成员", "Members")].map((label, i) => (
          <button
            key={label}
            onClick={() => setTab(i)}
            className={`relative pb-1.5 text-[11px] transition-colors ${
              i === tab ? "font-semibold text-slate-900" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            {label}
            {i === tab && <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-slate-900" />}
          </button>
        ))}
      </div>
      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.15 }}
        className="mt-3 space-y-1.5"
      >
        {tab === 0 ? (
          <>
            <div className="h-2 w-3/4 rounded bg-slate-800" />
            <div className="h-2 w-full rounded bg-slate-200" />
            <div className="h-2 w-2/3 rounded bg-slate-200" />
            <p className="pt-1 text-[9px] text-slate-400">{t("页面级大块内容切换", "Page-level content blocks")}</p>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-2 py-1.5">
              <span className="h-4 w-4 rounded-full bg-slate-200" />
              <div className="h-1.5 w-1/2 rounded bg-slate-200" />
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-2 py-1.5">
              <span className="h-4 w-4 rounded-full bg-slate-200" />
              <div className="h-1.5 w-1/3 rounded bg-slate-200" />
            </div>
            <p className="pt-1 text-[9px] text-slate-400">{t("整块区域整体换页", "Whole sections, one page each")}</p>
          </>
        )}
      </motion.div>
    </div>
  );
}

export function SegmentedVsStage() {
  const { t } = useI18n();
  const ranges = [
    { label: t("日", "Day"), value: "1.2k" },
    { label: t("周", "Week"), value: "8.4k" },
    { label: t("月", "Month"), value: "36.9k" },
  ];
  const [sel, setSel] = useState(0);
  return (
    <div className="relative h-44 border-b border-slate-100 bg-white p-3">
      <div className="mt-2 flex justify-center">
        <div className="flex rounded-full bg-slate-100 p-1">
          {ranges.map((r, i) => (
            <button
              key={r.label}
              aria-pressed={i === sel}
              onClick={() => setSel(i)}
              className={`relative rounded-full px-3.5 py-1 text-[11px] font-medium transition-colors ${
                i === sel ? "text-slate-900" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              {i === sel && (
                <motion.span
                  layoutId="vs-seg-pill"
                  className="absolute inset-0 rounded-full bg-white shadow-sm ring-1 ring-slate-200/70"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
              <span className="relative z-10">{r.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 text-center">
        <span className="text-xl font-black tabular-nums text-slate-900">{ranges[sel].value}</span>
        <span className="ml-1 text-[9px] text-slate-400">QPS</span>
      </div>
      <p className="mt-2 text-center text-[9px] text-slate-400">
        {t("同一图表换参数，内容就地更新", "Same chart, new param — content updates in place")}
      </p>
    </div>
  );
}

export function SwitchVsStage() {
  const { t } = useI18n();
  const [on, setOn] = useState(false);
  return (
    <div className="relative h-44 border-b border-slate-100 bg-white p-3">
      <div className="flex h-[80%] items-center justify-center gap-3">
        <div
          className={`grid h-16 w-28 place-items-center rounded-xl transition-colors duration-200 ${on ? "bg-[#111827]" : "bg-slate-100"}`}
        >
          <span className={`text-[10px] font-medium ${on ? "text-slate-300" : "text-slate-500"}`}>
            {on ? t("暗色面板", "Dark panel") : t("浅色面板", "Light panel")}
          </span>
        </div>
        <button
          role="switch"
          aria-checked={on}
          onClick={() => setOn((v) => !v)}
          className={`relative h-6 w-11 rounded-full transition-colors ${on ? "bg-emerald-500" : "bg-slate-300"}`}
        >
          <span
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`}
          />
        </button>
      </div>
      <p className="text-center text-[9px] text-slate-400">{t("一翻立刻生效（PATCH）", "One flip, instant effect (PATCH)")}</p>
    </div>
  );
}

export function CheckboxVsStage() {
  const { t } = useI18n();
  const [picked, setPicked] = useState({ cache: false, compress: false });
  const [applied, setApplied] = useState<string[]>([]);
  const apply = () =>
    setApplied([picked.cache ? t("启用缓存", "cache") : "", picked.compress ? t("压缩日志", "compress logs") : ""].filter(Boolean));
  const dirty =
    picked.cache !== applied.includes(t("启用缓存", "cache")) ||
    picked.compress !== applied.includes(t("压缩日志", "compress logs"));
  return (
    <div className="relative h-44 border-b border-slate-100 bg-white p-3">
      <div className="flex h-[80%] items-center justify-center gap-3">
        <div className="rounded-xl border border-slate-200 p-2.5">
          {([
            ["cache", t("启用缓存", "Enable cache")],
            ["compress", t("压缩日志", "Compress logs")],
          ] as const).map(([k, label]) => (
            <label key={k} className="flex cursor-pointer items-center gap-1.5 py-0.5">
              <input
                type="checkbox"
                checked={picked[k]}
                onChange={(e) => setPicked((p) => ({ ...p, [k]: e.target.checked }))}
                className="h-3 w-3 accent-slate-900"
              />
              <span className="text-[10px] text-slate-600">{label}</span>
            </label>
          ))}
        </div>
        <button
          onClick={apply}
          disabled={!dirty}
          className="rounded-lg bg-slate-900 px-3 py-1.5 text-[10px] font-semibold text-white transition disabled:opacity-30"
        >
          {t("应用", "Apply")}
        </button>
      </div>
      <p className="text-center text-[9px] text-slate-400">
        {applied.length
          ? `${t("已生效：", "Applied: ")} ${applied.join(" / ")}`
          : t("勾选只是暂存，应用后才生效（POST）", "Checks are staged; they apply on submit (POST)")}
      </p>
    </div>
  );
}

export function RadioVsStage() {
  const { t } = useI18n();
  const plans = [t("免费版", "Free"), t("专业版", "Pro"), t("企业版", "Enterprise")];
  const [sel, setSel] = useState(1);
  return (
    <div className="relative h-44 border-b border-slate-100 bg-white p-3">
      <div className="flex h-[80%] items-center justify-center gap-3">
        <div className="rounded-xl border border-slate-200 p-2">
          {plans.map((p, i) => (
            <label key={p} className="flex cursor-pointer items-center gap-1.5 py-1">
              <input
                type="radio"
                name="vs-radio"
                checked={sel === i}
                onChange={() => setSel(i)}
                className="h-3 w-3 accent-slate-900"
              />
              <span className={`text-[10px] ${sel === i ? "font-semibold text-slate-800" : "text-slate-500"}`}>{p}</span>
            </label>
          ))}
        </div>
        <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-[10px] font-semibold text-white">{plans[sel]}</span>
      </div>
      <p className="text-center text-[9px] text-slate-400">{t("互斥单选：选了 A 就不能选 B", "Mutually exclusive: pick A, lose B")}</p>
    </div>
  );
}

export function DropdownVsStage() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [ran, setRan] = useState<string | null>(null);
  const run = (cmd: string) => {
    setOpen(false);
    setRan(cmd);
    window.setTimeout(() => setRan(null), 1300);
  };
  return (
    <div className="relative h-44 border-b border-slate-100 bg-white">
      {open && <div className="absolute inset-0" onClick={() => setOpen(false)} />}
      <div className="relative flex h-[80%] items-center justify-center gap-3">
        <span className="font-mono text-[11px] text-slate-600">report-2041.csv</span>
        <div className="relative">
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={t("更多操作", "More actions")}
            className="grid h-7 w-7 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            ⋮
          </button>
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -4, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.97 }}
                transition={{ duration: 0.13 }}
                role="menu"
                className="absolute right-0 top-full z-10 mt-1 w-32 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl"
              >
                {[t("编辑", "Rename"), t("复制链接", "Copy link")].map((c) => (
                  <button
                    key={c}
                    role="menuitem"
                    onClick={() => run(c)}
                    className="block w-full px-2.5 py-1.5 text-left text-[10px] text-slate-700 hover:bg-slate-50"
                  >
                    {c}
                  </button>
                ))}
                <div className="my-1 border-t border-slate-100" />
                <button
                  role="menuitem"
                  onClick={() => run(t("删除", "Delete"))}
                  className="block w-full px-2.5 py-1.5 text-left text-[10px] font-medium text-rose-600 hover:bg-rose-50"
                >
                  {t("删除", "Delete")}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {ran && (
          <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[9px] text-white">
            {t("已执行", "ran")} {ran}
          </span>
        )}
      </div>
      <p className="text-center text-[9px] text-slate-400">
        {t("触发命令：编辑 / 删除 / 重命名", "Triggers commands: edit / delete / rename")}
      </p>
    </div>
  );
}

export function ComboboxVsStage() {
  const { t } = useI18n();
  const envs = [t("生产环境", "production"), t("预发环境", "staging"), t("开发环境", "development")];
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<string | null>(null);
  const filtered = envs.filter((e) => e.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="relative h-44 border-b border-slate-100 bg-white p-3">
      <div className="mx-auto mt-2 w-48 rounded-xl border border-slate-200">
        <div className="flex items-center gap-1.5 border-b border-slate-100 px-2 py-1.5">
          <Search size={11} className="text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("选择环境…", "Pick an environment…")}
            className="w-full text-[10px] outline-none placeholder:text-slate-300"
          />
        </div>
        {filtered.map((e) => (
          <button
            key={e}
            onClick={() => {
              setSel(e);
              setQ("");
            }}
            className="block w-full px-2 py-1 text-left text-[10px] text-slate-600 hover:bg-slate-50"
          >
            {e}
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-center text-[9px] text-slate-400">
        {sel
          ? `${t("已选值：", "Picked value: ")} ${sel}`
          : t("从列表里选一个值填进表单", "Picks a form value from a list")}
      </p>
    </div>
  );
}

/* ================= 新增 3 组接入 groups ================= */

export function VersusPanel() {
  const { t } = useI18n();
  const toast = useToast();
  const [gid, setGid] = useState("overlay");

  const groups: Group[] = [
    {
      id: "overlay",
      title: t("模态框·抽屉·弹出层", "Modal·Drawer·Popover"),
      subtitle: t("都是弹层，但打断程度完全不同。", "All overlays — wildly different interruption levels."),
      options: [
        {
          id: "modal",
          name: t("模态框 · Modal", "Modal"),
          subtitle: t("全屏阻断式：必须处理完确认框才能继续。", "Fully blocking: handle the dialog before anything else."),
          keyword: t("弹出一个居中 Modal 确认框，遮罩 + Esc 可关，焦点圈定", "A centered Modal confirm dialog with scrim, Esc close and focus trap"),
          stage: <ModalStage />,
        },
        {
          id: "drawer",
          name: t("抽屉 · Drawer", "Drawer"),
          subtitle: t("侧滑查看长详情：保留列表上下文。", "Slide in to inspect long details: list context preserved."),
          keyword: t("做一个右侧 Drawer 详情面板，宽 420px，弹簧滑入", "A right-side Drawer detail panel, 420px wide, spring slide-in"),
          stage: <DrawerStage />,
        },
        {
          id: "popover",
          name: t("气泡 · Popover", "Popover"),
          subtitle: t("按钮旁轻量菜单：点外即关，不遮罩。", "A light menu beside the button: outside-click close, no scrim."),
          keyword: t("按钮下方弹出 Popover 筛选气泡，边缘自动翻转", "A filter Popover anchored below the button with edge-aware flipping"),
          stage: <PopoverStage />,
        },
      ],
    },
    {
      id: "feedback",
      title: t("轻提示·横幅", "Toast·Banner"),
      subtitle: t("临时反馈还是常驻状态？", "Transient feedback or persistent status?"),
      options: [
        {
          id: "toast",
          name: t("轻提示 · Toast", "Toast"),
          subtitle: t("3 秒自动消失的轻量提示：看完即走。", "A light notice that auto-dismisses in ~3s: read and gone."),
          keyword: t("操作成功后弹 Toast，2.5 秒自动消失，堆叠上限 3 条", "A success Toast that auto-dismisses in 2.5s, max 3 stacked"),
          stage: <ToastStage />,
        },
        {
          id: "banner",
          name: t("横幅 · Alert", "Alert Banner"),
          subtitle: t("常驻页面内的持久警示：问题不解决不消失。", "A persistent in-page warning: stays until the problem resolves."),
          keyword: t("页面顶部加警告横幅，语义色底 + 图标，用户手动关闭", "A warning banner at the page top with semantic fill, icon and manual close"),
          stage: <BannerStage />,
        },
      ],
    },
    {
      id: "loading",
      title: t("骨架屏·加载圈", "Skeleton·Spinner"),
      subtitle: t("两种『加载中』的脾气。", "Two temperaments of 'loading'."),
      options: [
        {
          id: "skeleton",
          name: t("骨架屏 · Skeleton", "Skeleton"),
          subtitle: t("已知布局结构的优雅灰框占位。", "The elegant gray placeholder for known layouts."),
          keyword: t("列表加载用骨架屏，头像圆 + 两行文字条 + 扫光", "A list skeleton with avatar circle + text bars + shimmer"),
          stage: <SkeletonStage />,
        },
        {
          id: "spinner",
          name: t("转圈 · Spinner", "Spinner"),
          subtitle: t("未知结构或按钮内等待的旋转圈。", "A spinner for unknown structure or in-button waits."),
          keyword: t("等待期间显示居中 spinner 转圈，主色 500ms 一圈", "A centered spinner while waiting, brand color, 500ms per revolution"),
          stage: <SpinnerStage />,
        },
      ],
    },
    {
      id: "position",
      title: t("粘性·固定定位", "Sticky·Fixed"),
      subtitle: t("吸顶的两种姿势。", "Two ways to pin a header."),
      options: [
        {
          id: "sticky",
          name: t("粘性定位 · Sticky", "Sticky"),
          subtitle: t("不脱离文档流、滚到边缘才吸住。", "Stays in flow; pins only when reaching the edge."),
          keyword: t("导航用 position: sticky 吸顶 + 毛玻璃背景", "A sticky-positioned navbar with a frosted backdrop"),
          stage: <StickyStage />,
        },
        {
          id: "fixed",
          name: t("固定定位 · Fixed", "Fixed"),
          subtitle: t("永远悬浮钉死在视口某处，会盖住内容。", "Forever pinned to the viewport, covering whatever is under it."),
          keyword: t("顶栏用 position: fixed 固定视口，内容加 padding-top 补偿", "A fixed-position top bar with padding-top compensation on content"),
          stage: <FixedStage />,
        },
      ],
    },
    {
      id: "paging",
      title: t("分页·无限滚动", "Pagination·Infinite"),
      subtitle: t("精准取数还是信息流？", "Precise paging or an endless feed?"),
      options: [
        {
          id: "pagination",
          name: t("分页器 · Pagination", "Pagination"),
          subtitle: t("后台精准查某页数据：页码明确、可跳转、可分享 URL。", "Console-grade precision: explicit pages, jumpable, shareable URLs."),
          keyword: t("后台列表用分页器：页码 + 每页条数 + 总数，支持 URL 同步页码", "A console list with pagination: page numbers, page size, total count, URL-synced page"),
          stage: <PaginationStage />,
        },
        {
          id: "infinite",
          name: t("无限滚动 · Infinite Scroll", "Infinite Scroll"),
          subtitle: t("信息流刷内容：滚到底自动追加，沉浸不断流。", "Feeds for browsing: auto-append at the bottom, never breaking the flow."),
          keyword: t("信息流用无限滚动：触底自动加载下一页 + 加载指示器", "An infinite-scroll feed: auto-load the next page at the bottom with a loading indicator"),
          stage: <InfiniteScrollStage />,
        },
      ],
    },
    {
      id: "tabs-seg",
      title: t("选项卡·分段控制", "Tabs·Segmented"),
      subtitle: t("页面级切换还是局部参数？", "Page-level switching or local params?"),
      options: [
        {
          id: "tabs",
          name: t("选项卡 · Tabs", "Tabs"),
          subtitle: t("页面级大内容切换：整块区域换页。", "Page-level content blocks: whole sections swap."),
          keyword: t("页面级内容用 Tabs，键盘可达 + 指示线滑动", "Use Tabs for page-level content, keyboard reachable with a sliding indicator"),
          stage: <PageTabsStage />,
        },
        {
          id: "segmented",
          name: t("分段控制器 · Segmented", "Segmented Control"),
          subtitle: t("局部参数/视图单选：切换就地生效。", "Local param/view single-select: applies in place."),
          keyword: t("时间粒度切换用 Segmented Control（日/周/月），不承担导航", "Granularity switching uses a Segmented Control (day/week/month), never navigation"),
          stage: <SegmentedVsStage />,
        },
      ],
    },
    {
      id: "form-toggles",
      title: t("开关·复选·单选", "Switch·Checkbox·Radio"),
      subtitle: t("即时生效、提交生效、互斥单选。", "Instant, on-submit, and mutually exclusive."),
      options: [
        {
          id: "switch",
          name: t("开关 · Switch", "Switch"),
          subtitle: t("即时生效：一翻就改运行状态。", "Instant: one flip changes state right away."),
          keyword: t("即时生效的设置用 Switch（role=switch），翻转即 PATCH", "Use a Switch (role=switch) for instant-effect settings — a PATCH per flip"),
          stage: <SwitchVsStage />,
        },
        {
          id: "checkbox",
          name: t("复选框 · Checkbox", "Checkbox"),
          subtitle: t("多选暂存，随表单提交才生效。", "Multi-select staged, applied with the form."),
          keyword: t("批量勾选/同意条款用 Checkbox，随表单提交生效", "Use Checkboxes for batch picks and consent — applied on submit"),
          stage: <CheckboxVsStage />,
        },
        {
          id: "radio",
          name: t("单选框 · Radio", "Radio"),
          subtitle: t("互斥单选：选了 A 就不能选 B。", "Mutually exclusive: pick A, lose B."),
          keyword: t("互斥选项用 Radio group，默认选中一项", "Use a Radio group for mutually exclusive options, one pre-selected"),
          stage: <RadioVsStage />,
        },
      ],
    },
    {
      id: "menu-vs-select",
      title: t("下拉菜单·组合框", "Dropdown·Combobox"),
      subtitle: t("触发命令还是选择表单值？", "Triggering commands or picking values?"),
      options: [
        {
          id: "menu",
          name: t("命令菜单 · Dropdown Menu", "Dropdown Menu"),
          subtitle: t("⋮ 展开命令清单：编辑 / 复制 / 删除。", "The ⋮ command list: edit / copy / delete."),
          keyword: t("行级操作用 Dropdown Menu（role=menu），破坏项标红二次确认", "Row actions use a Dropdown Menu (role=menu) with destructive items red and confirmed"),
          stage: <DropdownVsStage />,
        },
        {
          id: "combobox",
          name: t("选择器 · Combobox", "Combobox"),
          subtitle: t("带输入过滤，选一个值填进表单。", "Typed filtering; picks one value into the form."),
          keyword: t("大数据量选值用 Combobox：输入过滤 + 键盘可达 + 多选标签", "Large option sets use a Combobox: typed filtering + keyboard + multi-select tags"),
          stage: <ComboboxVsStage />,
        },
      ],
    },
  ];

  const group = groups.find((g) => g.id === gid) ?? groups[0];

  const copyKeyword = async (kw: string) => {
    const ok = await copyTextToClipboard(kw);
    toast(ok ? t("已抄进剪贴板，粘进 Prompt 就能用", "Copied — paste it straight into your prompt") : t("复制失败，请手动选择文本", "Copy failed — select the text manually"));
  };

  return (
    <section id="versus" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <header className="flex flex-wrap items-end justify-between gap-3 pb-5 pt-10">
        <div className="flex items-start gap-4">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-violet-600 text-white shadow-sm">
            <FlaskConical size={20} />
          </div>
          <div>
            <div className="flex flex-wrap items-baseline gap-x-2.5">
              <span className="font-serif text-base italic text-slate-300">VS</span>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                {t("易混概念对照实验室", "Confusion Lab")}
              </h2>
            </div>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500">
              {t(
                "分不清 Modal 和 Drawer？同台点一遍，差别立刻长在手上。每个舞台都能真实交互。",
                "Can't tell Modal from Drawer? Poke them side by side and the difference sticks. Every stage is really interactive.",
              )}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {groups.map((g) => (
            <button
              key={g.id}
              onClick={() => setGid(g.id)} aria-pressed={g.id===gid}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                g.id === gid
                  ? "bg-violet-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-800"
              }`}
            >
              {g.title}
            </button>
          ))}
        </div>
      </header>

      <div className={`grid gap-5 ${group.options.length >= 3 ? "md:grid-cols-2 xl:grid-cols-3" : "md:grid-cols-2"}`}>
        {group.options.map((o) => (
          <div
            key={o.id}
            className="flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgb(15_23_42/0.04)]"
          >
            {o.stage}
            <div className="flex flex-1 flex-col gap-2 p-5">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900">{o.name}</h4>
                <button
                  onClick={() => void copyKeyword(o.keyword)}
                  className="flex shrink-0 items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-500 transition hover:bg-slate-900 hover:text-white"
                >
                  <Copy size={11} /> {t("抄进 Prompt", "Steal for prompt")}
                </button>
              </div>
              <p className="text-xs leading-relaxed text-slate-500">{o.subtitle}</p>
              <div className="mt-auto rounded-lg bg-slate-50 px-2.5 py-1.5 font-mono text-[10px] leading-relaxed text-slate-500">
                {o.keyword}
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-400">
        {t(
          "💡 记不住的时候：Modal 阻断 / Drawer 半阻断 / Popover 不阻断；Toast 自动走 / Banner 常驻；Skeleton 会预告 / Spinner 只转圈；Sticky 先滚后吸 / Fixed 一直钉着；分页器精准取数 / 无限滚动沉浸刷；Tabs 换页 / Segmented 换参数；Switch 即时 / Checkbox 提交 / Radio 互斥；Dropdown 发命令 / Combobox 选值。",
          "💡 Cheat sheet: Modal blocks / Drawer half-blocks / Popover never blocks; Toast auto-goes / Banner persists; Skeleton previews / Spinner just spins; Sticky scrolls-then-pins / Fixed never moves; Pagination fetches precisely / Infinite scroll keeps you in the flow; Tabs swap pages / Segmented swap params; Switch is instant / Checkbox submits / Radio excludes; Dropdown fires commands / Combobox picks values.",
        )}
      </p>
    </section>
  );
}
