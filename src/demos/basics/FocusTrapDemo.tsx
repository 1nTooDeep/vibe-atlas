import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useI18n } from "../../i18n";

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

/** Focus Trap —— 真圈禁：Tab 只在弹窗内循环，关闭焦点归还触发按钮 */
export default function FocusTrapDemo() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [focusLabel, setFocusLabel] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const openedRef=useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) { if (openedRef.current && triggerRef.current) triggerRef.current.focus({preventScroll:true}); return; }
    openedRef.current=true;
    const panel = panelRef.current;
    if (!panel) return;
    const first = panel.querySelector<HTMLElement>(FOCUSABLE);
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus(); // 归还焦点
        return;
      }
      if (e.key !== "Tab") return;
      const f = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!f.length) return;
      const firstEl = f[0];
      const lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    const onFocus = () => {
      const el = document.activeElement as HTMLElement;
      setFocusLabel(el?.dataset?.fname ?? el?.tagName ?? "");
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    onFocus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open]);

  return (
    <div className="absolute inset-0 grid place-items-center bg-slate-50 p-4 pb-10 pt-11">
      <div className="relative grid h-full w-full place-items-center">
      <div inert={open} aria-hidden={open} className={`absolute inset-0 grid place-items-center motion-safe:transition-opacity motion-safe:duration-200 ${open?"pointer-events-none opacity-0":"opacity-100"}`}>
        <div className="text-center">
          <button
            ref={triggerRef}
            data-fname={t("触发按钮", "trigger")}
            onClick={() => setOpen(true)}
            className="rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-slate-700"
          >
            {t("打开模态框", "Open modal")}
          </button>
          <p className="mt-2 text-[9px] text-slate-400">
            {t("打开后连按 Tab：焦点出不去", "Open it, hammer Tab: focus can't escape")}
          </p>
        </div>
      </div>
        <div
          ref={panelRef}
          role="dialog"
          aria-modal={open} inert={!open} aria-hidden={!open}
          aria-label={t("焦点圈禁演示", "Focus trap demo")}
          className={`w-full max-w-[250px] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl motion-safe:transition-[opacity,transform] motion-safe:duration-200 ${open?"opacity-100 scale-100":"pointer-events-none opacity-0 scale-95"}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800">{t("圈禁中", "Trapped")}</span>
            <button
              data-fname={t("关闭叉", "close")}
              onClick={() => { setOpen(false); triggerRef.current?.focus(); }}
              aria-label={t("关闭", "Close")}
              className="grid h-6 w-6 place-items-center rounded-full text-slate-400 transition hover:bg-slate-100"
            >
              <X size={12} />
            </button>
          </div>
          <input
            data-fname={t("输入框", "input")}
            placeholder={t("焦点成员 1", "focusable 1")}
            className="mt-3 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-[10px] outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
          />
          <div className="mt-2.5 flex gap-2">
            <button data-fname={t("取消", "cancel")} onClick={() => { setOpen(false); triggerRef.current?.focus(); }} className="flex-1 rounded-lg border border-slate-200 py-1.5 text-[10px] font-medium text-slate-600 transition hover:bg-slate-50">
              {t("取消", "Cancel")}
            </button>
            <button data-fname={t("确认", "confirm")} onClick={() => { setOpen(false); triggerRef.current?.focus(); }} className="flex-1 rounded-lg bg-sky-600 py-1.5 text-[10px] font-medium text-white transition hover:bg-sky-500">
              {t("确认", "Confirm")}
            </button>
          </div>
          <p className="mt-2.5 text-center font-mono text-[8.5px] text-slate-400">
            focus → <span className="text-sky-600">{focusLabel}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
