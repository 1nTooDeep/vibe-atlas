import { useRef } from "react";
import { Play } from "lucide-react";
import { useI18n } from "../../i18n";

/** Focus Ring —— 轮播聚焦演示 focus-visible 轮廓环 */
export default function FocusRingDemo() {
  const { t } = useI18n();
  const b1 = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const b2 = useRef<HTMLButtonElement>(null);
  const refs = [b1, input, b2] as const;
  const idx = useRef(0);

  const focusNext = () => {
    refs[idx.current % refs.length].current?.focus();
    idx.current += 1;
  };

  const ring = "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-sky-500 focus-visible:outline-offset-2";

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-white p-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button ref={b1} onClick={focusNext} className={`rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white ${ring}`}>
          {t("按钮 · Tab 我", "Button · Tab me")}
        </button>
        <input
          ref={input}
          placeholder={t("输入框", "Input field")}
          className={`w-40 rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none placeholder:text-slate-300 ${ring}`}
        />
        <button ref={b2} onClick={focusNext} className={`rounded-full border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 ${ring}`}>
          <Play size={12} className="inline" /> {t("圆角元素", "Pill element")}
        </button>
      </div>
      <button
        onClick={focusNext}
        className="rounded-full bg-sky-600 px-4 py-1.5 text-[11px] font-medium text-white shadow-sm transition hover:bg-sky-500"
      >
        {t("↻ 轮流聚焦（或按 Tab）", "↻ Cycle focus (or press Tab)")}
      </button>
      <p className="text-center text-[10px] text-slate-400">
        {t("环随元素圆角变化 · 鼠标点击按钮不触发，键盘才触发", "The ring follows each shape · mouse clicks don't trigger it, keyboards do")}
      </p>
    </div>
  );
}
