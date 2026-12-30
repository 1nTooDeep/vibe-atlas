import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

/** Select-only combobox. The trigger retains DOM focus; active option is announced via aria-activedescendant. */
export function StyledSelect({ label, options, value, onChange, placement = "bottom", triggerText, compact = false }: {
  label: string;
  options: readonly SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placement?: "top" | "bottom";
  triggerText?: string;
  compact?: boolean;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const chosenIndex = Math.max(0, options.findIndex(option => option.value === value));
  const index = Math.min(active, Math.max(0, options.length - 1));
  const chosen = options[chosenIndex];
  const typeAhead = useRef({ text: "", last: 0 });
  const begin = (next = chosenIndex) => {
    setActive(next);
    setOpen(true);
  };
  const choose = (next: string) => {
    onChange(next);
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!open) return;
    const closeOutside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  useEffect(() => {
    if (!open || !list.current) return;
    const node = list.current.children[index] as HTMLLIElement | undefined;
    const parent = list.current;
    if (!node) return;
    if (node.offsetTop < parent.scrollTop) parent.scrollTop = node.offsetTop;
    else if (node.offsetTop + node.offsetHeight > parent.scrollTop + parent.clientHeight) {
      parent.scrollTop = node.offsetTop + node.offsetHeight - parent.clientHeight;
    }
  }, [index, open]);

  return (
    <div ref={root} className="relative min-w-0">
      <button ref={trigger} type="button" role="combobox" aria-label={label} aria-haspopup="listbox"
        aria-expanded={open} aria-describedby={id + "-value"} aria-controls={open ? id + "-options" : undefined}
        aria-activedescendant={open && chosen ? id + "-option-" + index : undefined}
        disabled={!options.length} onClick={() => open ? setOpen(false) : begin()}
        onBlur={e => {if (!root.current?.contains(e.relatedTarget)) setOpen(false);}}
        onKeyDown={e => {
          if (!options.length) return;
          if (e.key === "Escape" && open) {
            e.stopPropagation(); e.preventDefault(); setOpen(false); return;
          }
          if (e.key === "Tab") {setOpen(false); return;}
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            const next = Math.max(0, Math.min(options.length - 1, (open ? index : chosenIndex) + (e.key === "ArrowDown" ? 1 : -1)));
            begin(next); return;
          }
          if (e.key === "Home" || e.key === "End") {
            e.preventDefault(); begin(e.key === "Home" ? 0 : options.length - 1); return;
          }
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (open && options[index]) choose(options[index].value);
            else begin();
            return;
          }
          if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
            const now = Date.now();
            const text = (now - typeAhead.current.last > 700 ? "" : typeAhead.current.text) + e.key.toLowerCase();
            typeAhead.current = { text, last: now };
            const match = options.findIndex(option => option.label.toLowerCase().startsWith(text));
            if (match >= 0) {e.preventDefault(); begin(match);}
          }
        }}
        className={`flex min-h-11 w-full min-w-0 items-center justify-between gap-2 rounded-lg text-left text-xs font-medium text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-600 disabled:opacity-50 ${compact?"px-2 py-1 hover:bg-slate-100 aria-expanded:bg-slate-100":"border border-slate-200 bg-white px-3 py-2 shadow-sm hover:border-slate-300 aria-expanded:border-sky-400"}`}>
        <span id={id + "-value"} className={triggerText ? "sr-only" : "min-w-0 truncate tabular-nums"}>{chosen?.label ?? "—"}</span>{triggerText && <span className="min-w-0 truncate">{triggerText}</span>}
        <ChevronDown size={15} aria-hidden className={`shrink-0 text-slate-500 motion-safe:transition-transform motion-safe:duration-150 ${open ? "rotate-180" : ""}`}/>
      </button>
      {open && (
        <ul id={id + "-options"} ref={list} role="listbox" aria-label={label}
          className={`absolute ${compact?"right-0 w-36":"inset-x-0"} z-20 max-h-40 min-w-0 overflow-y-auto overscroll-contain rounded-xl border border-slate-200 bg-white p-1 shadow-lg shadow-slate-900/10 [scrollbar-color:#94a3b8_#f1f5f9] [scrollbar-width:thin] ${placement === "top" ? "bottom-full mb-1" : "top-full mt-1"}`}>
          {options.map((option, i) => (
            <li id={id + "-option-" + i} role="option" aria-selected={option.value === value} key={option.value}
              onMouseDown={event => event.preventDefault()} onPointerMove={e => {if(e.pointerType === "mouse") setActive(i);}} onClick={() => choose(option.value)}
              className={`flex min-h-10 cursor-pointer items-center justify-between gap-1 rounded-md px-2 py-1 text-xs leading-relaxed ${i === index ? "bg-sky-50 text-sky-900 ring-1 ring-inset ring-sky-100" : "text-slate-700"} ${option.value === value ? "font-semibold" : ""}`}>
              <span className="min-w-0 break-words tabular-nums">{option.label}</span>
              {option.value === value && <Check size={14} className="shrink-0 text-sky-700" aria-hidden/>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
