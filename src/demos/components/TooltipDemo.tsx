import { useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import { useI18n } from "../../i18n";

/** Tooltip —— 悬停 300ms 延迟出现的纯文字小气泡 */
export default function TooltipDemo() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const enter = () => {
    timer.current = window.setTimeout(() => setShow(true), 300);
  };
  const leave = () => {
    window.clearTimeout(timer.current);
    setShow(false);
  };

  return (
    <div className="absolute inset-0 bg-white">
      <div className="grid h-full place-items-center">
        <div className="relative">
          {show && (
            <div className="absolute -top-9 left-1/2 z-10 -translate-x-1/2 rounded-md bg-slate-900 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-white shadow-lg">
              {t("删除该部署", "Delete deployment")}
              <div className="absolute left-1/2 top-full h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-slate-900" />
            </div>
          )}
          <button
            onMouseEnter={enter}
            onMouseLeave={leave}
            onFocus={enter}
            onBlur={leave}
            aria-describedby="demo-tooltip"
            className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-slate-500 transition hover:border-rose-300 hover:text-rose-500"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <p id="demo-tooltip" className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] text-slate-400">
        {t("悬停 300ms 出现 · 纯文字 · 即看即走", "Appears after 300ms hover · plain text · in and out")}
      </p>
    </div>
  );
}
