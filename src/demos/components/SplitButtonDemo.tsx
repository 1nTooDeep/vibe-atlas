import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, FilePlus2, LayoutTemplate, MessageSquarePlus, Plus } from "lucide-react";
import { useI18n } from "../../i18n";

type Action = "new" | "conversation" | "template";

/** Two independent commands in one visual button: primary action and related menu. */
export default function SplitButtonDemo() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState<Action | null>(null);
  const [count, setCount] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const items = useRef<Array<HTMLButtonElement | null>>([]);
  const initial = useRef(0);
  const id = useId();
  const labels = {
    new: t("新建", "Create new"),
    conversation: t("从会话新建", "Create from conversation"),
    template: t("从模板创建", "Create from template"),
  };

  function close(restore = false) {
    setOpen(false);
    if (restore) trigger.current?.focus({ preventScroll: true });
  }

  function show(index = 0) {
    initial.current = index;
    setOpen(true);
  }

  function run(action: Action) {
    setLast(action);
    setCount(n => n + 1);
    close(action !== "new");
  }

  useEffect(() => {
    if (!open) return;
    items.current[initial.current]?.focus({ preventScroll: true });
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const focusOutside = (event: FocusEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", focusOutside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", focusOutside);
    };
  }, [open]);

  function onMenuKey(event: KeyboardEvent<HTMLDivElement>) {
    const current = items.current.indexOf(document.activeElement as HTMLButtonElement);
    let next: number;
    switch (event.key) {
      case "Escape": event.preventDefault(); event.stopPropagation(); close(true); return;
      case "ArrowDown": next = (current + 1) % 2; break;
      case "ArrowUp": next = (current + 1) % 2; break;
      case "Home": next = 0; break;
      case "End": next = 1; break;
      case "Tab": close(true); return; // native Tab continues from the menu trigger
      default: return;
    }
    event.preventDefault();
    items.current[next]?.focus({ preventScroll: true });
  }

  return (
    <div className="absolute inset-0 flex flex-col items-center bg-slate-50 px-3 pt-12">
      <div ref={root} className="relative w-max max-w-full">
        <div role="group" aria-label={t("新建操作", "Create actions")} className="flex w-fit mx-auto rounded-lg bg-sky-600 text-white shadow-sm">
          <button type="button" onClick={() => run("new")}
            className="inline-flex min-h-11 items-center gap-2 rounded-l-lg px-4 text-sm font-semibold hover:bg-sky-700 active:bg-sky-800 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 motion-safe:transition-colors">
            <Plus size={16} aria-hidden="true" />{labels.new}
          </button>
          <button type="button" ref={trigger} aria-label={t("更多新建方式", "More creation options")}
            aria-haspopup="menu" aria-expanded={open} aria-controls={id}
            onClick={() => open ? close(true) : show()}
            onKeyDown={e => {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                if (open) items.current[e.key === "ArrowUp" ? 1 : 0]?.focus();
                else show(e.key === "ArrowUp" ? 1 : 0);
              } else if (e.key === "Escape" && open) { e.preventDefault(); e.stopPropagation(); close(true); }
            }}
            className="grid min-h-11 min-w-11 place-items-center rounded-r-lg border-l border-white/30 hover:bg-sky-700 active:bg-sky-800 aria-expanded:bg-sky-800 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 motion-safe:transition-colors">
            <ChevronDown size={16} aria-hidden="true" className={`motion-safe:transition-transform motion-safe:duration-150 ${open ? "rotate-180" : ""}`} />
          </button>
        </div>
        <div id={id} role="menu" aria-label={t("更多新建方式", "More creation options")} aria-hidden={!open}
          inert={!open} onKeyDown={onMenuKey}
          className={`absolute left-1/2 top-full z-10 mt-1 w-56 -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-1 shadow-lg motion-safe:transition-[opacity,transform] motion-safe:duration-150 ${open ? "opacity-100 translate-y-0" : "pointer-events-none invisible opacity-0 -translate-y-1"}`}>
          {([{ action: "conversation", icon: MessageSquarePlus }, { action: "template", icon: LayoutTemplate }] as const).map(({action, icon: Icon}, index) => (
            <button key={action} type="button" role="menuitem" tabIndex={-1}
              ref={node => { items.current[index] = node; }}
              onClick={() => run(action)}
              className="flex min-h-11 w-full items-center gap-2 rounded-lg px-2 text-left text-xs font-medium text-slate-700 hover:bg-sky-50 focus:bg-sky-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-sky-500">
              <Icon size={15} className="shrink-0 text-slate-500" aria-hidden="true" />{labels[action]}
            </button>
          ))}
        </div>
      </div>
      <div role="status" aria-live="polite" className="mt-auto mb-9 flex max-w-full items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-center text-[10px] text-slate-600">
        <FilePlus2 size={12} className="shrink-0 text-sky-600" aria-hidden="true" />
        {last ? <span>{t("已模拟", "Simulated")}: {labels[last]} · {count}</span> : <span>{t("选择操作，不创建实际任务", "Try an action · no real task is created")}</span>}
      </div>
    </div>
  );
}
