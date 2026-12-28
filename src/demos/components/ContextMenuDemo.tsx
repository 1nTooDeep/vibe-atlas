import { useEffect, useRef, useState } from "react";
import { Copy, MousePointer2, Pencil, Trash2 } from "lucide-react";
import { useI18n } from "../../i18n";

/** Context Menu —— 右键在光标处落菜单：clamp 进画布，Esc / 点外部关闭 */
export default function ContextMenuDemo() {
  const { t } = useI18n();
  const triggerRef=useRef<HTMLButtonElement>(null);
  const menuRef=useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [lastPos,setLastPos]=useState<{x:number;y:number}|null>(null);
  const [acted, setActed] = useState<string | null>(null);

  const items = [
    { icon: Copy, zh: "复制", en: "Copy" },
    { icon: Pencil, zh: "重命名", en: "Rename" },
    { icon: Trash2, zh: "删除", en: "Delete", danger: true },
  ];

  const openAt = (clientX: number, clientY: number) => {
    const r = areaRef.current?.getBoundingClientRect();
    if (!r) return;
    // clamp：菜单 128×108，不溢出画布
    const x = Math.min(clientX - r.left, r.width - 132);
    const y = Math.min(clientY - r.top, r.height - 112);
    const next={x:Math.max(4,x),y:Math.max(4,y)}; setLastPos(next);setPos(next);
    setActed(null);
  };

  useEffect(() => {
    if (!pos) return;
    menuRef.current?.querySelector("button")?.focus({preventScroll:true});
    const onKey = (e: KeyboardEvent) => {
      if(e.key==="Escape"){setPos(null);triggerRef.current?.focus({preventScroll:true})}
      if(e.key==="ArrowDown"||e.key==="ArrowUp"){const items=Array.from(menuRef.current?.querySelectorAll("button")??[]);if(!items.length)return;e.preventDefault(); const i=items.indexOf(document.activeElement as HTMLButtonElement);items[(i+(e.key==="ArrowDown"?1:-1)+items.length)%items.length]?.focus()}
    };
    const onDown = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest("[data-ctx-menu]")) setPos(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onDown);
    };
  }, [pos]);

  return (
    <div className="absolute inset-0 flex flex-col bg-slate-50 p-4 pb-10 pt-11">
      <div
        ref={areaRef}
        onContextMenu={(e) => {
          e.preventDefault();
          openAt(e.clientX, e.clientY);
        }}
        className="relative min-h-0 flex-1 rounded-xl border border-dashed border-slate-300 bg-white"
      >
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="text-center">
            <MousePointer2 size={16} className="mx-auto text-slate-300" />
            <p className="mt-1 text-[10px] text-slate-400">
              {acted
                ? t(`已执行：${acted}`, `Done: ${acted}`)
                : t("在这里右键（或点下方按钮）", "Right-click here (or use the button)")}
            </p>
          </div>
        </div>
        {lastPos && (
          <div
            ref={menuRef} data-ctx-menu
            role="menu" inert={!pos} aria-hidden={!pos}
            className={`absolute z-10 w-32 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl motion-safe:transition-[opacity,transform] motion-safe:duration-150 ${pos?"atlas-fade-in opacity-100 translate-y-0":"pointer-events-none opacity-0 -translate-y-1"}`}
            style={{ left: lastPos.x, top: lastPos.y }}
          >
            {items.map((it) => (
              <button
                key={it.en}
                role="menuitem"
                onClick={() => { setActed(t(it.zh, it.en)); setPos(null);triggerRef.current?.focus({preventScroll:true}); }}
                className={`flex w-full items-center gap-2 px-3 py-1.5 text-left text-[10px] font-medium transition hover:bg-slate-50 ${it.danger ? "text-rose-600" : "text-slate-700"}`}
              >
                <it.icon size={11} className={it.danger ? "text-rose-400" : "text-slate-400"} />
                {t(it.zh, it.en)}
              </button>
            ))}
          </div>
        )}
      </div>
      <button ref={triggerRef} aria-expanded={!!pos}
        onClick={() => {
          const r = areaRef.current?.getBoundingClientRect();
          if (r) openAt(r.left + r.width * 0.55, r.top + r.height * 0.4);
        }}
        className="mt-2 self-center rounded-full bg-slate-900 px-3 py-1 text-[10px] font-medium text-white transition hover:bg-slate-700"
      >
        {t("模拟右键", "Simulate right-click")}
      </button>
    </div>
  );
}
